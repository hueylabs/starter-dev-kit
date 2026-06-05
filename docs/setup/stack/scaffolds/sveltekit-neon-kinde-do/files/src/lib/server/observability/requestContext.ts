import type { RequestEvent } from '@sveltejs/kit';
import { logger } from '$lib/server/logger';

/** Assign opaque request correlation ID (call early in hooks). */
export function assignRequestId(event: RequestEvent): string {
	const id = crypto.randomUUID();
	event.locals.requestId = id;
	return id;
}

/** Child logger with requestId when present. */
export function requestLogger(event: Pick<RequestEvent, 'locals'>) {
	const requestId = event.locals.requestId;
	return requestId ? logger.child({ requestId }) : logger;
}
