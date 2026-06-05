import type { Handle, HandleServerError } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { handleAuth, getKindeServerSession } from '@kinde-oss/kinde-auth-sveltekit';
import * as Sentry from '@sentry/sveltekit';
import { appVersion } from '$lib/server/app-version';
import { env } from '$lib/server/env';
import { hashIp } from '$lib/server/hashIp';
import {
	assignRequestId,
	requestLogger,
	scrubSentryBreadcrumb,
	scrubSentryEvent,
	serializeError,
} from '$lib/server/observability';
import { publicLimiter, apiLimiter, authLimiter } from '$lib/server/ratelimit';
import {
	isAuthLogoutPath,
	isKindeCallbackPath,
	shouldLogApiClientError,
} from '$lib/server/hooks-paths';

if (env.SENTRY_DSN) {
	Sentry.init({
		dsn: env.SENTRY_DSN,
		environment: env.NODE_ENV,
		release: env.APP_RELEASE,
		sendDefaultPii: false,
		tracesSampleRate: env.NODE_ENV === 'production' ? 0.1 : 1.0,
		beforeSend(event) {
			return scrubSentryEvent(event);
		},
		beforeBreadcrumb(breadcrumb) {
			return scrubSentryBreadcrumb(breadcrumb);
		},
	});
}

const requestIdHandle: Handle = async ({ event, resolve }) => {
	assignRequestId(event);
	return resolve(event);
};

const populateLocals: Handle = async ({ event, resolve }) => {
	const { isAuthenticated, getUser } = getKindeServerSession();
	event.locals.isAuthenticated = await isAuthenticated();
	event.locals.user = event.locals.isAuthenticated ? ((await getUser()) ?? null) : null;
	return resolve(event);
};

const SLOW_REQUEST_MS = 1000;

const requestLogHandle: Handle = async ({ event, resolve }) => {
	const log = requestLogger(event);
	const start = Date.now();
	const response = await resolve(event);
	const duration = Date.now() - start;
	const path = event.url.pathname;
	const isApi = path.startsWith('/api/');
	const ipHash = hashIp(event.getClientAddress());
	const base = {
		method: event.request.method,
		path,
		status: response.status,
		duration,
	};

	if (response.status >= 500) {
		log.error('Server error response', {
			...base,
			userId: event.locals.user?.id,
		});
	} else if (response.status === 401 && isApi) {
		log.warn('API auth failure', {
			...base,
			ipHash,
		});
	} else if (response.status === 403 && isApi) {
		log.warn('API forbidden', {
			...base,
			ipHash,
			userId: event.locals.user?.id,
		});
	} else if (shouldLogApiClientError(path, response.status)) {
		log.warn('API client error', {
			...base,
			userId: event.locals.user?.id,
		});
	} else if (duration > SLOW_REQUEST_MS) {
		log.warn('Slow request', base);
	}

	return response;
};

const authEventLogger: Handle = async ({ event, resolve }) => {
	const log = requestLogger(event);
	const path = event.url.pathname;
	const isKindeCallback = isKindeCallbackPath(path);
	const isLogout = isAuthLogoutPath(path);
	const ipHash = hashIp(event.getClientAddress());

	let logoutUserId: string | undefined;
	if (isLogout) {
		const { isAuthenticated, getUser } = getKindeServerSession();
		if (await isAuthenticated()) {
			logoutUserId = (await getUser())?.id;
		}
	}

	const response = await resolve(event);

	if (isKindeCallback) {
		if (response.status >= 400) {
			log.warn('Auth login failed', {
				path,
				status: response.status,
				ipHash,
			});
		} else {
			const { isAuthenticated, getUser } = getKindeServerSession();
			if (await isAuthenticated()) {
				const user = await getUser();
				log.info('Auth login success', {
					userId: user?.id,
					ipHash,
				});
			}
		}
	}

	if (isLogout) {
		log.info('Auth logout', {
			userId: logoutUserId,
			ipHash,
		});
	}

	return response;
};

function rateLimitJsonResponse(
	reset: number,
	limit: number,
	code = 'RATE_LIMITED'
): Response {
	return new Response(
		JSON.stringify({ error: { code, message: 'Too many requests' } }),
		{
			status: 429,
			headers: {
				'Content-Type': 'application/json',
				'X-RateLimit-Limit': String(limit),
				'X-RateLimit-Remaining': '0',
				'Retry-After': String(Math.ceil((reset - Date.now()) / 1000)),
			},
		}
	);
}

const rateLimitHandle: Handle = async ({ event, resolve }) => {
	const log = requestLogger(event);
	const path = event.url.pathname;
	const isApiRoute = path.startsWith('/api/');
	const isAuthRoute = path.startsWith('/api/auth/');
	const isKindeCallback = isKindeCallbackPath(path);
	const isSvelteKitInternal = path.startsWith('/_app/');

	if (isAuthRoute && !isKindeCallback) {
		const ip = event.getClientAddress();
		const ipHash = hashIp(ip);
		const { success, limit, reset } = await authLimiter.limit(`ip:${ipHash}`);

		if (!success) {
			log.warn('Auth rate limit hit', { path, ipHash });
			return rateLimitJsonResponse(reset, limit);
		}

		return resolve(event);
	}

	if (!isApiRoute || isKindeCallback || isSvelteKitInternal) {
		return resolve(event);
	}

	const ip = event.getClientAddress();
	const ipHash = hashIp(ip);
	const isAuthenticated = !!event.locals.user;

	const limiter = isAuthenticated ? apiLimiter : publicLimiter;
	const identifier = isAuthenticated
		? `user:${event.locals.user!.id}`
		: `ip:${ipHash}`;

	const { success, limit, remaining, reset } = await limiter.limit(identifier);

	if (!success) {
		log.warn('Global rate limit hit', {
			path,
			identifier: isAuthenticated ? `user:${event.locals.user?.id}` : `ip:${ipHash}`,
		});

		return rateLimitJsonResponse(reset, limit);
	}

	const response = await resolve(event);
	response.headers.set('X-RateLimit-Limit', String(limit));
	response.headers.set('X-RateLimit-Remaining', String(remaining));
	return response;
};

/**
 * CSP connect-src: extend when adding third parties (Sentry, Neon, Upstash, CDN).
 * @see templates/README.md#content-security-policy
 */
function buildContentSecurityPolicy(nonce: string): string {
	return [
		"default-src 'self'",
		`script-src 'self' 'nonce-${nonce}'`,
		"style-src 'self' 'unsafe-inline'",
		"img-src 'self' data: https:",
		"font-src 'self'",
		"connect-src 'self' https://*.kinde.com https://*.ingest.sentry.io https://*.upstash.io",
		"frame-ancestors 'none'",
		"base-uri 'self'",
		"object-src 'none'",
	].join('; ');
}

const securityHeaders: Handle = async ({ event, resolve }) => {
	const nonce = crypto.randomUUID();

	const response = await resolve(event, {
		transformPageChunk: ({ html }) =>
			html
				.replace(/%sveltekit\.nonce%/g, nonce)
				.replace(/%app\.version%/g, appVersion),
	});

	if (event.locals.requestId) {
		response.headers.set('X-Request-Id', event.locals.requestId);
	}

	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	response.headers.set('Content-Security-Policy', buildContentSecurityPolicy(nonce));

	if (env.NODE_ENV === 'staging') {
		response.headers.set('X-Robots-Tag', 'noindex, nofollow');
	}

	if (env.NODE_ENV !== 'development') {
		response.headers.set(
			'Strict-Transport-Security',
			'max-age=31536000; includeSubDomains; preload'
		);
	}

	return response;
};

// handleAuth registers /api/auth/* and validates OAuth `state` on kinde_callback (CSRF)
export const handle = sequence(
	handleAuth,
	requestIdHandle,
	requestLogHandle,
	populateLocals,
	authEventLogger,
	rateLimitHandle,
	securityHeaders
);

const logServerError: HandleServerError = ({ error, event, status }) => {
	if (status === 404) return;

	const log = requestLogger(event);

	if (env.SENTRY_DSN) {
		if (event.locals.user?.id) {
			Sentry.setUser({ id: event.locals.user.id });
		}
		if (event.locals.requestId) {
			Sentry.setTag('request_id', event.locals.requestId);
		}
	}

	log.error('Unhandled request error', {
		error: serializeError(error),
		path: event.url.pathname,
		status,
	});
};

export const handleError = env.SENTRY_DSN
	? Sentry.handleErrorWithSentry(logServerError)
	: logServerError;
