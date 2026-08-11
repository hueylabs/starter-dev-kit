import type { ChatStreamEvent } from './types';

/**
 * Encode buffered LLM events as Server-Sent Events.
 * On client disconnect (`cancel`), aborts `signal` so the provider stops.
 */
export function createSseStream(
	source: AsyncGenerator<ChatStreamEvent>,
	signal?: AbortSignal,
	onCancel?: () => void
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
			} catch {
				if (!signal?.aborted) {
					controller.enqueue(
						encoder.encode(
							`data: ${JSON.stringify({ type: 'error', message: 'Something went wrong' })}\n\n`
						)
					);
				}
				controller.close();
			}
		},
		cancel() {
			onCancel?.();
		},
	});
}
