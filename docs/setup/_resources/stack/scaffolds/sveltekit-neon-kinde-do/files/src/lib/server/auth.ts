import { redirect, error } from '@sveltejs/kit';
import {
	kindeAuthClient,
	type SessionManager,
} from '@kinde-oss/kinde-auth-sveltekit';
import type { RequestEvent } from '@sveltejs/kit';
import { verifyKindeAccessToken } from '$lib/server/auth-bearer';

/** Minimal user shape shared by cookie session and Bearer JWT paths. */
export type AppUser = {
	id: string;
	email?: string | null;
	given_name?: string | null;
	family_name?: string | null;
	picture?: string | null;
};

function asSessionManager(request: Request): SessionManager {
	return request as unknown as SessionManager;
}

function mapKindeUser(user: {
	id: string;
	email?: string | null;
	given_name?: string | null;
	family_name?: string | null;
	picture?: string | null;
}): AppUser {
	return {
		id: user.id,
		email: user.email ?? null,
		given_name: user.given_name ?? null,
		family_name: user.family_name ?? null,
		picture: user.picture ?? null,
	};
}

/**
 * Require an authenticated cookie session. Redirects to Kinde login when missing.
 */
export async function requireAuth(
	locals: App.Locals,
	request?: Request
): Promise<AppUser> {
	if (locals.user) return locals.user;

	if (request) {
		const session = asSessionManager(request);
		if (await kindeAuthClient.isAuthenticated(session)) {
			const user = await kindeAuthClient.getUser(session);
			if (user?.id) return mapKindeUser(user);
		}
	}

	redirect(302, '/api/auth/login');
}

/**
 * Admin gate — requires Kinde permission `admin` (configure in Kinde dashboard).
 * @see https://docs.kinde.com/developer-tools/sdks/backend/sveltekit-sdk/#user-permissions
 */
export async function requireAdmin(
	locals: App.Locals,
	request: Request
): Promise<AppUser> {
	const user = await requireAuth(locals, request);
	const session = asSessionManager(request);
	const permission = await kindeAuthClient.getPermission(session, 'admin');
	if (!permission?.isGranted) error(403, 'Forbidden');
	return user;
}

/**
 * `/api/v1/*` and `+server.ts` — cookie session (same-origin) or Bearer (Kinde access token).
 */
export async function requireApiAuth(
	request: Request,
	locals?: App.Locals
): Promise<AppUser> {
	const authHeader = request.headers.get('authorization');
	if (authHeader?.startsWith('Bearer ')) {
		const token = authHeader.slice('Bearer '.length).trim();
		if (!token) error(401, 'Unauthorized');
		try {
			return await verifyKindeAccessToken(token);
		} catch {
			error(401, 'Unauthorized');
		}
	}

	if (locals?.user) return locals.user;

	const session = asSessionManager(request);
	if (!(await kindeAuthClient.isAuthenticated(session))) error(401, 'Unauthorized');
	const user = await kindeAuthClient.getUser(session);
	if (!user?.id) error(401, 'Unauthorized');
	return mapKindeUser(user);
}

export async function getOptionalUser(
	locals: App.Locals,
	request?: Request
): Promise<AppUser | null> {
	if (locals.user) return locals.user;

	if (!request) return null;

	const session = asSessionManager(request);
	if (!(await kindeAuthClient.isAuthenticated(session))) return null;
	const user = await kindeAuthClient.getUser(session);
	if (!user?.id) return null;
	return mapKindeUser(user);
}

/** Populate locals from the request session (call after sessionHooks). */
export async function resolveSessionUser(event: RequestEvent): Promise<{
	user: AppUser | null;
	isAuthenticated: boolean;
}> {
	const session = asSessionManager(event.request);
	const isAuthenticated = await kindeAuthClient.isAuthenticated(session);
	if (!isAuthenticated) {
		return { user: null, isAuthenticated: false };
	}
	const user = await kindeAuthClient.getUser(session);
	if (!user?.id) {
		return { user: null, isAuthenticated: false };
	}
	return { user: mapKindeUser(user), isAuthenticated: true };
}
