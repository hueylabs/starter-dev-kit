import { describe, it, expect } from 'vitest';
import { estimateInputTokens, totalReservation } from '$lib/server/llm/estimate';
import type { ChatMessage } from '$lib/server/llm/types';

describe('estimateInputTokens', () => {
	it('returns the floor for empty or very short input', () => {
		expect(estimateInputTokens([])).toBe(16);
		expect(estimateInputTokens([{ role: 'user', content: 'hi' }])).toBeGreaterThanOrEqual(16);
	});

	it('grows with message content length', () => {
		const short: ChatMessage[] = [{ role: 'user', content: 'a'.repeat(30) }];
		const long: ChatMessage[] = [{ role: 'user', content: 'a'.repeat(300) }];
		expect(estimateInputTokens(long)).toBeGreaterThan(estimateInputTokens(short));
	});

	it('accounts for every message, not just the first', () => {
		const one: ChatMessage[] = [{ role: 'user', content: 'a'.repeat(100) }];
		const many: ChatMessage[] = [
			{ role: 'system', content: 'a'.repeat(100) },
			{ role: 'user', content: 'a'.repeat(100) },
			{ role: 'assistant', content: 'a'.repeat(100) },
		];
		expect(estimateInputTokens(many)).toBeGreaterThan(estimateInputTokens(one) * 2);
	});

	it('over-reserves rather than under-reserves (conservative ~3 chars/token plus 15% buffer)', () => {
		const chars = 3_000;
		const messages: ChatMessage[] = [{ role: 'user', content: 'a'.repeat(chars) }];
		const naiveTokens = Math.ceil((chars + 8) / 4); // typical ~4 chars/token estimate
		expect(estimateInputTokens(messages)).toBeGreaterThan(naiveTokens);
	});
});

describe('totalReservation', () => {
	it('sums input estimate and requested max output tokens', () => {
		const messages: ChatMessage[] = [{ role: 'user', content: 'hello world' }];
		const inputEstimate = estimateInputTokens(messages);
		expect(totalReservation(messages, 512)).toBe(inputEstimate + 512);
	});

	it('reserves at least 1 output token even when maxOutputTokens is zero or negative', () => {
		const messages: ChatMessage[] = [{ role: 'user', content: 'hello' }];
		const inputEstimate = estimateInputTokens(messages);
		expect(totalReservation(messages, 0)).toBe(inputEstimate + 1);
		expect(totalReservation(messages, -10)).toBe(inputEstimate + 1);
	});
});
