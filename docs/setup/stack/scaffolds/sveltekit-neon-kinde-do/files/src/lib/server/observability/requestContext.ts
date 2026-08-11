import type { RequestEvent } from '@sveltejs/kit';
import { logger } from '$lib/server/logger';

/** Assign opaque request correlation ID (call early in hooks). */
export function assignRequestId(event: RequestEvent): string {
	const id = crypto.randomUUID();
	event.locals.requestId = id;
	return id;
}

type LogBindings = Record<string, unknown>;

type AppLogger = {
	info: (message: string, bindings?: LogBindings) => void;
	warn: (message: string, bindings?: LogBindings) => void;
	error: (message: string, bindings?: LogBindings) => void;
	debug: (message: string, bindings?: LogBindings) => void;
};

function wrap(base: typeof logger): AppLogger {
	return {
		info: (message, bindings) =>
			bindings ? base.info(bindings, message) : base.info(message),
		warn: (message, bindings) =>
			bindings ? base.warn(bindings, message) : base.warn(message),
		error: (message, bindings) =>
			bindings ? base.error(bindings, message) : base.error(message),
		debug: (message, bindings) =>
			bindings ? base.debug(bindings, message) : base.debug(message),
	};
}

/** Child logger with requestId when present — message-first API for app code. */
export function requestLogger(event: Pick<RequestEvent, 'locals'>): AppLogger {
	const requestId = event.locals.requestId;
	return wrap(requestId ? logger.child({ requestId }) : logger);
}
