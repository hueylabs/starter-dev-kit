import Anthropic from '@anthropic-ai/sdk';
import { env } from '$lib/server/env';
import type { ChatMessage, ChatResult, ChatStreamEvent, TokenUsage } from '../types';
import { ExternalServiceError } from '$lib/server/errors';

function getClient(): Anthropic {
	if (!env.ANTHROPIC_API_KEY) {
		throw new ExternalServiceError('Anthropic', new Error('ANTHROPIC_API_KEY not configured'));
	}
	return new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
}

function splitSystem(messages: ChatMessage[]): {
	system?: string;
	messages: Anthropic.MessageParam[];
} {
	const systemParts = messages.filter((m) => m.role === 'system').map((m) => m.content);
	const rest = messages
		.filter((m) => m.role !== 'system')
		.map((m) => ({
			role: m.role as 'user' | 'assistant',
			content: m.content,
		}));
	return {
		system: systemParts.length > 0 ? systemParts.join('\n') : undefined,
		messages: rest,
	};
}

function usageFrom(usage: Anthropic.Usage | undefined): TokenUsage {
	return {
		inputTokens: usage?.input_tokens ?? 0,
		outputTokens: usage?.output_tokens ?? 0,
	};
}

export async function anthropicComplete(
	model: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): Promise<ChatResult> {
	const client = getClient();
	const { system, messages: chatMessages } = splitSystem(messages);
	try {
		const response = await client.messages.create(
			{
				model,
				max_tokens: maxTokens,
				system,
				messages: chatMessages,
			},
			{ signal }
		);
		const text =
			response.content[0]?.type === 'text' ? response.content[0].text : '';
		return {
			text,
			usage: usageFrom(response.usage),
			provider: 'anthropic',
			model,
		};
	} catch (cause) {
		throw new ExternalServiceError('Anthropic', cause);
	}
}

export async function* anthropicStream(
	model: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): AsyncGenerator<ChatStreamEvent> {
	const client = getClient();
	const { system, messages: chatMessages } = splitSystem(messages);
	try {
		const stream = client.messages.stream(
			{
				model,
				max_tokens: maxTokens,
				system,
				messages: chatMessages,
			},
			{ signal }
		);

		for await (const event of stream) {
			if (
				event.type === 'content_block_delta' &&
				event.delta.type === 'text_delta'
			) {
				yield { type: 'token', text: event.delta.text };
			}
		}

		const final = await stream.finalMessage();
		yield {
			type: 'done',
			usage: usageFrom(final.usage),
			provider: 'anthropic',
			model,
		};
	} catch (cause) {
		throw new ExternalServiceError('Anthropic', cause);
	}
}
