import { describe, it, expect } from 'vitest';
import { assertSameOrigin } from '$lib/server/origin';

describe('assertSameOrigin', () => {
	it('allows requests with no Origin header', () => {
		const request = new Request('https://app.example.com/api/v1/chat', { method: 'POST' });
		expect(() => assertSameOrigin(request)).not.toThrow();
	});

	it('allows matching Origin', () => {
		const request = new Request('https://app.example.com/api/v1/chat', {
			method: 'POST',
			headers: { Origin: 'https://app.example.com' },
		});
		expect(() => assertSameOrigin(request)).not.toThrow();
	});

	it('rejects mismatched Origin', () => {
		const request = new Request('https://app.example.com/api/v1/chat', {
			method: 'POST',
			headers: { Origin: 'https://evil.example.com' },
		});
		expect(() => assertSameOrigin(request)).toThrow();
	});
});
