/**
 * Shared model allowlist — safe for client and server imports (no `$lib/server` / env).
 */
export const ALLOWED_MODEL_IDS = [
	'gpt-4o-mini',
	'gpt-4o',
	'claude-3-5-haiku-20241022',
	'claude-3-5-sonnet-20241022',
] as const;

export type AllowedModelId = (typeof ALLOWED_MODEL_IDS)[number];

export const ALLOWED_MODEL_DEFAULTS: Record<
	AllowedModelId,
	{ provider: 'openai' | 'anthropic'; defaultMaxTokens: number }
> = {
	'gpt-4o-mini': { provider: 'openai', defaultMaxTokens: 4096 },
	'gpt-4o': { provider: 'openai', defaultMaxTokens: 4096 },
	'claude-3-5-haiku-20241022': { provider: 'anthropic', defaultMaxTokens: 4096 },
	'claude-3-5-sonnet-20241022': { provider: 'anthropic', defaultMaxTokens: 4096 },
};
