import { completeChat, streamChat } from './client';
import { scanPrompt, scanResponse } from './guard';
import { reserveQuota, reconcileQuota, releaseQuota } from './quotas';
import { resolveModel } from './models';
import { totalReservation } from './estimate';
import { env } from '$lib/server/env';
import { logger } from '$lib/server/logger';
import type { ChatMessage, ChatResult, ChatStreamEvent, RunChatOptions } from './types';

function clampMaxTokens(requested: number | undefined, modelDefault: number): number {
	const base = requested ?? modelDefault;
	return Math.min(base, modelDefault, env.LLM_REQUEST_MAX_TOKENS);
}

/**
 * Non-streaming chat — full response after provider completes and output scan passes.
 * Provider-incurred usage is never released on post-provider failures.
 */
export async function runChat(options: RunChatOptions): Promise<ChatResult> {
	const { userId, messages, model, stream, signal } = options;
	if (stream) {
		throw new Error('Use runChatBuffered for buffered delivery requests');
	}

	const { defaultMaxTokens } = resolveModel(model);
	const maxTokens = clampMaxTokens(options.maxTokens, defaultMaxTokens);
	const reserved = totalReservation(messages, maxTokens);

	await reserveQuota(userId, reserved);

	let providerUsage: { inputTokens: number; outputTokens: number } | null = null;

	try {
		await scanPrompt(messages);

		const started = Date.now();
		const result = await completeChat(model, messages, maxTokens, signal);
		providerUsage = result.usage;

		const actualTokens = result.usage.inputTokens + result.usage.outputTokens;
		await reconcileQuota(userId, reserved, actualTokens);

		await scanResponse(result.text);

		logger.info(
			{
				userId,
				provider: result.provider,
				model: result.model,
				inputTokens: result.usage.inputTokens,
				outputTokens: result.usage.outputTokens,
				durationMs: Date.now() - started,
			},
			'LLM chat completed'
		);

		return result;
	} catch (err) {
		if (!providerUsage) {
			await releaseQuota(userId, reserved);
		}
		throw err;
	}
}

/**
 * Buffered chat delivery — consumes the provider stream, safety-scans the full text,
 * then yields buffered token events. Not live end-user streaming (TTFT is delayed until
 * scan approval). Rejected output yields zero token events; provider usage still counts.
 */
export async function* runChatBuffered(
	options: RunChatOptions
): AsyncGenerator<ChatStreamEvent> {
	const { userId, messages, model, signal } = options;

	const { defaultMaxTokens } = resolveModel(model);
	const maxTokens = clampMaxTokens(options.maxTokens, defaultMaxTokens);
	const reserved = totalReservation(messages, maxTokens);

	await reserveQuota(userId, reserved);
	const bufferedTokens: ChatStreamEvent[] = [];
	let fullText = '';
	let doneEvent: Extract<ChatStreamEvent, { type: 'done' }> | null = null;
	let providerUsage: { inputTokens: number; outputTokens: number } | null = null;

	try {
		await scanPrompt(messages);

		const started = Date.now();

		for await (const event of streamChat(model, messages, maxTokens, signal)) {
			if (event.type === 'token') {
				fullText += event.text;
				if (fullText.length > env.LLM_MAX_OUTPUT_CHARS) {
					throw new Error('LLM output exceeded LLM_MAX_OUTPUT_CHARS while buffering');
				}
				bufferedTokens.push(event);
			} else {
				providerUsage = event.usage;
				const actualTokens = event.usage.inputTokens + event.usage.outputTokens;
				await reconcileQuota(userId, reserved, actualTokens);
				await scanResponse(fullText);
				logger.info(
					{
						userId,
						provider: event.provider,
						model: event.model,
						inputTokens: event.usage.inputTokens,
						outputTokens: event.usage.outputTokens,
						durationMs: Date.now() - started,
					},
					'LLM buffered delivery completed'
				);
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
		if (!providerUsage) {
			await releaseQuota(userId, reserved);
		}
		throw err;
	}
}

/** @deprecated Use runChatBuffered — name retained for route compatibility. */
export const runChatStream = runChatBuffered;

export type { ChatMessage, ChatResult, ChatStreamEvent };
