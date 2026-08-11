import { env } from '$lib/server/env';

const MAX_MESSAGE_LENGTH = 200;

export type SerializedError = {
	name: string;
	code?: string;
	message: string;
	stack?: string;
};

function readCode(err: Error): string | undefined {
	const code = (err as Error & { code?: unknown }).code;
	return typeof code === 'string' ? code : undefined;
}

function truncateMessage(message: string): string {
	if (message.length <= MAX_MESSAGE_LENGTH) return message;
	return `${message.slice(0, MAX_MESSAGE_LENGTH)}…`;
}

/**
 * Safe error shape for logs — no raw causes or provider response bodies.
 * Stack traces only outside production.
 */
export function serializeError(error: unknown): SerializedError {
	if (error instanceof Error) {
		const serialized: SerializedError = {
			name: error.name,
			message: truncateMessage(error.message),
		};
		const code = readCode(error);
		if (code !== undefined) {
			serialized.code = code;
		}
		if (env.NODE_ENV !== 'production' && error.stack) {
			serialized.stack = error.stack;
		}
		return serialized;
	}

	return {
		name: 'UnknownError',
		message: truncateMessage(String(error)),
	};
}
