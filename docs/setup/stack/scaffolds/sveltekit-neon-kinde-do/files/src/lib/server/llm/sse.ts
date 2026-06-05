import type { ChatStreamEvent } from './types';

/** Encode LLM stream events as Server-Sent Events for browser clients. */
export function createSseStream(
	source: AsyncGenerator<ChatStreamEvent>,
	signal?: AbortSignal
): ReadableStream<Uint8Array> {
	const encoder = new TextEncoder();

	return new ReadableStream({
		async start(controller) {
			try {
				for await (const event of source) {
					if (signal?.aborted) break;
					const payload = JSON.stringify(event);
					controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
				}
				controller.close();
			} catch (error) {
				const message =
					error instanceof Error ? error.message : 'Stream failed';
				controller.enqueue(
					encoder.encode(
						`data: ${JSON.stringify({ type: 'error', message: 'Something went wrong' })}\n\n`
					)
				);
				controller.close();
			}
		},
		cancel() {
			// Client disconnected — provider abort via signal passed to runChatStream
		},
	});
}
