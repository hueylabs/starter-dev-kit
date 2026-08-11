import OpenAI from 'openai';
import { env } from '$lib/server/env';
import type { ChatMessage, ChatResult, ChatStreamEvent, TokenUsage } from '../types';
import { ExternalServiceError } from '$lib/server/errors';

function getClient(): OpenAI {
	if (!env.OPENAI_API_KEY) {
		throw new ExternalServiceError('OpenAI', new Error('OPENAI_API_KEY not configured'));
	}
	return new OpenAI({ apiKey: env.OPENAI_API_KEY });
}

function toOpenAiMessages(messages: ChatMessage[]): OpenAI.Chat.ChatCompletionMessageParam[] {
	return messages.map((m) => ({ role: m.role, content: m.content }));
}

function usageFrom(completion: OpenAI.Chat.ChatCompletion): TokenUsage {
	return {
		inputTokens: completion.usage?.prompt_tokens ?? 0,
		outputTokens: completion.usage?.completion_tokens ?? 0,
	};
}

export async function openaiComplete(
	model: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): Promise<ChatResult> {
	const client = getClient();
	try {
		const completion = await client.chat.completions.create(
			{
				model,
				messages: toOpenAiMessages(messages),
				max_tokens: maxTokens,
			},
			{ signal }
		);
		const text = completion.choices[0]?.message?.content ?? '';
		return {
			text,
			usage: usageFrom(completion),
			provider: 'openai',
			model,
		};
	} catch (cause) {
		throw new ExternalServiceError('OpenAI', cause);
	}
}

export async function* openaiStream(
	model: string,
	messages: ChatMessage[],
	maxTokens: number,
	signal?: AbortSignal
): AsyncGenerator<ChatStreamEvent> {
	const client = getClient();
	try {
		const stream = await client.chat.completions.create(
			{
				model,
				messages: toOpenAiMessages(messages),
				max_tokens: maxTokens,
				stream: true,
				stream_options: { include_usage: true },
			},
			{ signal }
		);

		let usage: TokenUsage = { inputTokens: 0, outputTokens: 0 };

		for await (const chunk of stream) {
			if (chunk.usage) {
				usage = {
					inputTokens: chunk.usage.prompt_tokens ?? 0,
					outputTokens: chunk.usage.completion_tokens ?? 0,
				};
			}
			const delta = chunk.choices[0]?.delta?.content;
			if (delta) {
				yield { type: 'token', text: delta };
			}
		}

		yield { type: 'done', usage, provider: 'openai', model };
	} catch (cause) {
		throw new ExternalServiceError('OpenAI', cause);
	}
}
