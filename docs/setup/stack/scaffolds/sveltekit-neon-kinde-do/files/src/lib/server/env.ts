import { z } from 'zod';
import { env as privateEnv } from '$env/dynamic/private';

/** Optional fields — empty string in `.env` must not fail Zod `.url()` / `.min(1)`. */
const OPTIONAL_KEYS = [
	'DATABASE_SERVICE_URL',
	'KINDE_CLIENT_SECRET',
	'KINDE_POST_LOGIN_REDIRECT_URL',
	'KINDE_AUDIENCE',
	'ADDRESS_HEADER',
	'XFF_DEPTH',
	'ORIGIN',
	'SENTRY_DSN',
	'APP_RELEASE',
	'OPENAI_API_KEY',
	'ANTHROPIC_API_KEY',
	'LLM_GUARD_URL',
	'KINDE_AUTH_WITH_PKCE',
	'LLM_KILL_SWITCH',
] as const;

function emptyStringsToUndefined(
	raw: Record<string, string | undefined>
): Record<string, string | undefined> {
	const out: Record<string, string | undefined> = { ...raw };
	for (const key of OPTIONAL_KEYS) {
		if (out[key] === '') {
			out[key] = undefined;
		}
	}
	return out;
}

const privateSchema = z.object({
	DATABASE_URL: z.string().url(),
	/** Optional — service role for RLS bypass (migrations/admin only). See row-level-security agent. */
	DATABASE_SERVICE_URL: z.string().url().optional(),
	KINDE_CLIENT_ID: z.string().min(1),
	KINDE_ISSUER_URL: z.string().url(),
	KINDE_CLIENT_SECRET: z.string().min(1).optional(),
	KINDE_REDIRECT_URL: z.string().url(),
	KINDE_POST_LOGOUT_REDIRECT_URL: z.string().url(),
	KINDE_POST_LOGIN_REDIRECT_URL: z.string().url().optional(),
	KINDE_AUTH_WITH_PKCE: z
		.string()
		.optional()
		.transform((v) => v === 'true' || v === '1'),
	KINDE_AUDIENCE: z.string().min(1).optional(),
	/** SvelteKit / adapter-node: trusted proxy address header (e.g. X-Forwarded-For on DO App Platform) */
	ADDRESS_HEADER: z.string().min(1).optional(),
	XFF_DEPTH: z.coerce.number().int().positive().optional(),
	ORIGIN: z.string().url().optional(),
	NODE_ENV: z.enum(['development', 'staging', 'production', 'test']),
	SENTRY_DSN: z.string().url().optional(),
	/** Git SHA or deploy ID for Sentry release — set in CI */
	APP_RELEASE: z.string().min(1).optional(),
	UPSTASH_REDIS_REST_URL: z.string().url(),
	UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
	/** HMAC key for pseudonymising IPs in logs and rate-limit identifiers */
	IP_HASH_SECRET: z.string().min(32),
	/** LLM providers — configure at least one for AI features */
	OPENAI_API_KEY: z.string().min(1).optional(),
	ANTHROPIC_API_KEY: z.string().min(1).optional(),
	/** Optional sidecar exposing POST /scan { text, direction } → { valid, reason? } */
	LLM_GUARD_URL: z.string().url().optional(),
	LLM_DAILY_TOKEN_CAP: z.coerce.number().int().positive().default(100_000),
	LLM_REQUEST_MAX_TOKENS: z.coerce.number().int().positive().default(4_096),
	LLM_MAX_MESSAGE_CHARS: z.coerce.number().int().positive().default(32_000),
	LLM_MAX_OUTPUT_CHARS: z.coerce.number().int().positive().default(100_000),
	LLM_KILL_SWITCH: z
		.string()
		.optional()
		.transform((v) => v === 'true' || v === '1'),
});

export type ParsedPrivateEnv = z.infer<typeof privateSchema> & {
	LLM_KILL_SWITCH: boolean;
	KINDE_AUTH_WITH_PKCE: boolean;
	XFF_DEPTH: number;
};

/**
 * Parse and refine private env. Exported for unit tests — app code uses `env`.
 *
 * Local recommended mode: `KINDE_AUTH_WITH_PKCE=true` with no client secret.
 * Staging/production: require `ADDRESS_HEADER` (correct client IP behind DO proxy)
 * and `KINDE_AUDIENCE` (Bearer JWTs must be audience-bound).
 * Upstash stays required in all environments (no fail-open in-memory limiter).
 */
export function parsePrivateEnv(
	raw: Record<string, string | undefined>
): ParsedPrivateEnv {
	const parsed = privateSchema.parse(emptyStringsToUndefined(raw));
	const pkce = parsed.KINDE_AUTH_WITH_PKCE ?? false;

	if (!pkce && !parsed.KINDE_CLIENT_SECRET) {
		throw new Error(
			'KINDE_CLIENT_SECRET is required unless KINDE_AUTH_WITH_PKCE=true'
		);
	}

	const deployed =
		parsed.NODE_ENV === 'staging' || parsed.NODE_ENV === 'production';
	if (deployed && !parsed.ADDRESS_HEADER) {
		throw new Error(
			'ADDRESS_HEADER is required in staging/production (e.g. X-Forwarded-For on DigitalOcean App Platform) so rate limits are not shared across all clients behind the proxy'
		);
	}
	if (deployed && !parsed.KINDE_AUDIENCE) {
		throw new Error(
			'KINDE_AUDIENCE is required in staging/production so Bearer access tokens cannot be any JWT from the issuer'
		);
	}

	return {
		...parsed,
		LLM_KILL_SWITCH: parsed.LLM_KILL_SWITCH ?? false,
		KINDE_AUTH_WITH_PKCE: pkce,
		XFF_DEPTH: parsed.XFF_DEPTH ?? 1,
	};
}

export const env = parsePrivateEnv(privateEnv);
