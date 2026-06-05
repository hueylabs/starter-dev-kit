import type { LlmProvider } from './types';
import { ValidationError } from '$lib/server/errors';
import { env } from '$lib/server/env';

/** Allowlisted models — add only after reviewing cost and safety. */
export const ALLOWED_MODELS = {
	// OpenAI
	'gpt-4o-mini': { provider: 'openai' as const, defaultMaxTokens: 4096 },
	'gpt-4o': { provider: 'openai' as const, defaultMaxTokens: 4096 },
	// Anthropic
	'claude-3-5-haiku-20241022': { provider: 'anthropic' as const, defaultMaxTokens: 4096 },
	'claude-3-5-sonnet-20241022': { provider: 'anthropic' as const, defaultMaxTokens: 4096 },
} as const;

export type AllowedModelId = keyof typeof ALLOWED_MODELS;

export function resolveModel(modelId: string): {
	id: AllowedModelId;
	provider: LlmProvider;
	defaultMaxTokens: number;
} {
	const config = ALLOWED_MODELS[modelId as AllowedModelId];
	if (!config) {
		throw new ValidationError(`Model not allowed: ${modelId}`);
	}
	return { id: modelId as AllowedModelId, ...config };
}

export function isProviderConfigured(provider: LlmProvider): boolean {
	if (provider === 'openai') return Boolean(env.OPENAI_API_KEY);
	if (provider === 'anthropic') return Boolean(env.ANTHROPIC_API_KEY);
	return false;
}
