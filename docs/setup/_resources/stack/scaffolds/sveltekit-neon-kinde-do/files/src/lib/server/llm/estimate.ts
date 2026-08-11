import type { ChatMessage } from './types';

/**
 * Conservative input-token estimate (no provider tokenizer dependency).
 * Prefers modest over-reservation to systematic under-reservation.
 */
export function estimateInputTokens(messages: ChatMessage[]): number {
	let chars = 0;
	for (const message of messages) {
		chars += message.content.length + 8; // role/framing overhead
	}
	// ~3 chars/token is more conservative than the usual ~4
	const approx = Math.ceil(chars / 3);
	return Math.max(16, Math.ceil(approx * 1.15));
}

export function totalReservation(messages: ChatMessage[], maxOutputTokens: number): number {
	return estimateInputTokens(messages) + Math.max(1, maxOutputTokens);
}
