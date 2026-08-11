import { describe, it, expect } from 'vitest';
import { resolveModel } from '$lib/server/llm/models';
import { ValidationError } from '$lib/server/errors';

describe('resolveModel', () => {
	it('resolves an allowlisted OpenAI model', () => {
		const result = resolveModel('gpt-4o-mini');
		expect(result.provider).toBe('openai');
	});

	it('resolves an allowlisted Anthropic model', () => {
		const result = resolveModel('claude-3-5-haiku-20241022');
		expect(result.provider).toBe('anthropic');
	});

	it('rejects unknown models', () => {
		expect(() => resolveModel('gpt-5-ultra')).toThrow(ValidationError);
	});
});
