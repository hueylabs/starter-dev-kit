import { describe, it, expect } from 'vitest';
import { hashIp } from '$lib/server/hashIp';

describe('hashIp', () => {
	it('returns a stable HMAC digest for the same IP', () => {
		expect(hashIp('203.0.113.1')).toBe(hashIp('203.0.113.1'));
	});

	it('does not return the raw IP', () => {
		const ip = '203.0.113.1';
		const hashed = hashIp(ip);
		expect(hashed).not.toBe(ip);
		expect(hashed).toHaveLength(16);
	});

	it('produces different digests for different IPs', () => {
		expect(hashIp('203.0.113.1')).not.toBe(hashIp('203.0.113.2'));
	});
});
