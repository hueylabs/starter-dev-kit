import type { LlmProvider } from './types';
import { ValidationError } from '$lib/server/errors';
import { env } from '$lib/server/env';
import {
	ALLOWED_MODEL_DEFAULTS,
	ALLOWED_MODEL_IDS,
	type AllowedModelId,
} from '$lib/llm-models';

/** Server re-export of allowlisted models (with provider metadata). */
export const ALLOWED_MODELS = ALLOWED_MODEL_DEFAULTS;

export type { AllowedModelId };

export function resolveModel(modelId: string): {
	id: AllowedModelId;
	provider: LlmProvider;
	defaultMaxTokens: number;
} {
	if (!(ALLOWED_MODEL_IDS as readonly string[]).includes(modelId)) {
		throw new ValidationError(`Model not allowed: ${modelId}`);
	}
	const id = modelId as AllowedModelId;
	const config = ALLOWED_MODEL_DEFAULTS[id];
	return { id, ...config };
}

export function isProviderConfigured(provider: LlmProvider): boolean {
	if (provider === 'openai') return Boolean(env.OPENAI_API_KEY);
	if (provider === 'anthropic') return Boolean(env.ANTHROPIC_API_KEY);
	return false;
}
