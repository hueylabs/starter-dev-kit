import { resolveModel, isProviderConfigured } from './models';
import { openaiComplete, openaiStream } from './providers/openai';
import { anthropicComplete, anthropicStream } from './providers/anthropic';
import type { ChatMessage, ChatResult, ChatStreamEvent } from './types';
import { ExternalServiceError } from '$lib/server/errors';

export async function completeChat(
	modelId: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): Promise<ChatResult> {
	const { id, provider } = resolveModel(modelId);
	if (!isProviderConfigured(provider)) {
		throw new ExternalServiceError(
			provider,
			new Error(`${provider} API key not configured`)
		);
	}
	if (provider === 'openai') return openaiComplete(id, messages, maxTokens, signal);
	return anthropicComplete(id, messages, maxTokens, signal);
}

export function streamChat(
	modelId: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): AsyncGenerator<ChatStreamEvent> {
	const { id, provider } = resolveModel(modelId);
	if (!isProviderConfigured(provider)) {
		throw new ExternalServiceError(
			provider,
			new Error(`${provider} API key not configured`)
		);
	}
	if (provider === 'openai') return openaiStream(id, messages, maxTokens, signal);
	return anthropicStream(id, messages, maxTokens, signal);
}
