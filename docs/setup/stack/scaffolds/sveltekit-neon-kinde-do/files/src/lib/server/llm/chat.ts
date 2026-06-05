import { completeChat, streamChat } from './client';
import { scanPrompt, scanResponse } from './guard';
import { reserveQuota, reconcileQuota, releaseQuota } from './quotas';
import { resolveModel } from './models';
import { env } from '$lib/server/env';
import { logger } from '$lib/server/logger';
import type { ChatMessage, ChatResult, ChatStreamEvent, RunChatOptions } from './types';

function clampMaxTokens(requested: number, modelDefault: number): number {
	return Math.min(requested, modelDefault, env.LLM_REQUEST_MAX_TOKENS);
}

/** Non-streaming chat — full response after provider completes. */
export async function runChat(options: RunChatOptions): Promise<ChatResult> {
	const { userId, messages, model, stream, signal } = options;
	if (stream) {
		throw new Error('Use runChatStream for streaming requests');
	}

	const { defaultMaxTokens } = resolveModel(model);
	const maxTokens = clampMaxTokens(options.maxTokens, defaultMaxTokens);

	await reserveQuota(userId, maxTokens);
	try {
		await scanPrompt(messages);

		const started = Date.now();
		const result = await completeChat(model, messages, maxTokens, signal);

		await scanResponse(result.text);
		const actualTokens = result.usage.inputTokens + result.usage.outputTokens;
		await reconcileQuota(userId, maxTokens, actualTokens);

		logger.info('LLM chat completed', {
			userId,
			provider: result.provider,
			model: result.model,
			inputTokens: result.usage.inputTokens,
			outputTokens: result.usage.outputTokens,
			durationMs: Date.now() - started,
		});

		return result;
	} catch (err) {
		await releaseQuota(userId, maxTokens);
		throw err;
	}
}

/**
 * Streaming chat — buffers tokens until output scan passes, then replays to the client.
 * Prevents harmful model output from reaching the browser during SSE.
 */
export async function* runChatStream(
	options: RunChatOptions
): AsyncGenerator<ChatStreamEvent> {
	const { userId, messages, model, signal } = options;

	const { defaultMaxTokens } = resolveModel(model);
	const maxTokens = clampMaxTokens(options.maxTokens, defaultMaxTokens);

	await reserveQuota(userId, maxTokens);
	const bufferedTokens: ChatStreamEvent[] = [];
	let fullText = '';
	let doneEvent: Extract<ChatStreamEvent, { type: 'done' }> | null = null;

	try {
		await scanPrompt(messages);

		const started = Date.now();

		for await (const event of streamChat(model, messages, maxTokens, signal)) {
			if (event.type === 'token') {
				fullText += event.text;
				bufferedTokens.push(event);
			} else {
				await scanResponse(fullText);
				const actualTokens = event.usage.inputTokens + event.usage.outputTokens;
				await reconcileQuota(userId, maxTokens, actualTokens);
				logger.info('LLM stream completed', {
					userId,
					provider: event.provider,
					model: event.model,
					inputTokens: event.usage.inputTokens,
					outputTokens: event.usage.outputTokens,
					durationMs: Date.now() - started,
				});
				doneEvent = event;
			}
		}

		for (const tokenEvent of bufferedTokens) {
			yield tokenEvent;
		}
		if (doneEvent) {
			yield doneEvent;
		}
	} catch (err) {
		await releaseQuota(userId, maxTokens);
		throw err;
	}
}

export type { ChatMessage, ChatResult, ChatStreamEvent };
