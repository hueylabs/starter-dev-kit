import pino from 'pino';
import { appVersion } from '$lib/server/app-version';
import { env } from '$lib/server/env';
import { REDACT_PATHS } from '$lib/server/observability/redactPaths';

export const logger = pino({
	level: env.NODE_ENV === 'production' ? 'info' : 'debug',
	base: {
		service: 'web',
		version: appVersion,
		env: env.NODE_ENV,
	},
	...(env.NODE_ENV !== 'production' && {
		transport: {
			target: 'pino-pretty',
			options: { colorize: true },
		},
	}),
	redact: {
		paths: [...REDACT_PATHS],
		censor: '[REDACTED]',
	},
});
