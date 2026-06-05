import type { Breadcrumb, Event } from '@sentry/sveltekit';
import {
	SENSITIVE_FIELD_NAMES,
	SENSITIVE_QUERY_PARAMS,
} from '$lib/server/observability/redactPaths';

function redactObjectKeys(data: Record<string, unknown>): void {
	for (const field of SENSITIVE_FIELD_NAMES) {
		if (field in data) data[field] = '[REDACTED]';
	}
}

function scrubQueryString(url: string): string {
	try {
		const parsed = new URL(url);
		for (const param of SENSITIVE_QUERY_PARAMS) {
			if (parsed.searchParams.has(param)) {
				parsed.searchParams.set(param, '[REDACTED]');
			}
		}
		return parsed.toString();
	} catch {
		return url;
	}
}

function scrubBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb {
	const scrubbed = { ...breadcrumb };

	if (typeof scrubbed.data === 'object' && scrubbed.data !== null) {
		const data = { ...(scrubbed.data as Record<string, unknown>) };
		redactObjectKeys(data);
		scrubbed.data = data;
	}

	if (typeof scrubbed.message === 'string') {
		scrubbed.message = scrubQueryString(scrubbed.message);
	}

	return scrubbed;
}

/** Strip PII and secrets before events reach Sentry. */
export function scrubSentryEvent(event: Event): Event {
	if (event.request?.headers) {
		delete event.request.headers['authorization'];
		delete event.request.headers['cookie'];
		delete event.request.headers['set-cookie'];
	}

	if (event.request?.data && typeof event.request.data === 'object') {
		redactObjectKeys(event.request.data as Record<string, unknown>);
	}

	if (event.request?.url) {
		event.request.url = scrubQueryString(event.request.url);
	}

	if (event.user) {
		const id = event.user.id;
		event.user = id ? { id: String(id) } : {};
	}

	if (event.extra && typeof event.extra === 'object') {
		redactObjectKeys(event.extra as Record<string, unknown>);
	}

	if (event.breadcrumbs) {
		event.breadcrumbs = event.breadcrumbs.map(scrubBreadcrumb);
	}

	return event;
}

export function scrubSentryBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb | null {
	return scrubBreadcrumb(breadcrumb);
}
