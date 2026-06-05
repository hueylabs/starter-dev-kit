import { describe, it, expect } from 'vitest';
import { hashEmail } from '$lib/server/hashEmail';
import { hashIp } from '$lib/server/hashIp';

describe('hashEmail', () => {
	it('returns stable 16-char hex for normalized email', () => {
		const a = hashEmail('User@Example.COM');
		const b = hashEmail('user@example.com');
		expect(a).toBe(b);
		expect(a).toMatch(/^[a-f0-9]{16}$/);
	});

	it('differs from hashIp for same string input', () => {
		const value = '192.168.0.1';
		expect(hashEmail(value)).not.toBe(hashIp(value));
	});
});
