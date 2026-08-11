import { describe, it, expect } from 'vitest';
import { parsePrivateEnv } from '$lib/server/env';

const base = {
	DATABASE_URL: 'postgresql://user:pass@localhost:5432/test?sslmode=require',
	KINDE_CLIENT_ID: 'test-client',
	KINDE_ISSUER_URL: 'https://test.kinde.com',
	KINDE_REDIRECT_URL: 'http://localhost:5173/api/auth/kinde_callback',
	KINDE_POST_LOGOUT_REDIRECT_URL: 'http://localhost:5173',
	KINDE_AUTH_WITH_PKCE: 'true',
	NODE_ENV: 'development',
	UPSTASH_REDIS_REST_URL: 'https://example.upstash.io',
	UPSTASH_REDIS_REST_TOKEN: 'test-token',
	IP_HASH_SECRET: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
} as const;

describe('parsePrivateEnv', () => {
	it('treats empty optional strings as undefined', () => {
		const env = parsePrivateEnv({
			...base,
			SENTRY_DSN: '',
			OPENAI_API_KEY: '',
			KINDE_CLIENT_SECRET: '',
			KINDE_AUDIENCE: '',
			ADDRESS_HEADER: '',
		});
		expect(env.SENTRY_DSN).toBeUndefined();
		expect(env.OPENAI_API_KEY).toBeUndefined();
		expect(env.KINDE_CLIENT_SECRET).toBeUndefined();
		expect(env.KINDE_AUDIENCE).toBeUndefined();
		expect(env.ADDRESS_HEADER).toBeUndefined();
		expect(env.KINDE_AUTH_WITH_PKCE).toBe(true);
	});

	it('requires KINDE_CLIENT_SECRET when PKCE is false', () => {
		expect(() =>
			parsePrivateEnv({
				...base,
				KINDE_AUTH_WITH_PKCE: 'false',
			})
		).toThrow(/KINDE_CLIENT_SECRET/);
	});

	it('allows missing secret when PKCE is true', () => {
		const env = parsePrivateEnv({ ...base });
		expect(env.KINDE_AUTH_WITH_PKCE).toBe(true);
		expect(env.KINDE_CLIENT_SECRET).toBeUndefined();
	});

	it('requires ADDRESS_HEADER and KINDE_AUDIENCE in production', () => {
		expect(() =>
			parsePrivateEnv({
				...base,
				NODE_ENV: 'production',
			})
		).toThrow(/ADDRESS_HEADER/);

		expect(() =>
			parsePrivateEnv({
				...base,
				NODE_ENV: 'production',
				ADDRESS_HEADER: 'X-Forwarded-For',
			})
		).toThrow(/KINDE_AUDIENCE/);

		const env = parsePrivateEnv({
			...base,
			NODE_ENV: 'production',
			ADDRESS_HEADER: 'X-Forwarded-For',
			KINDE_AUDIENCE: 'https://api.example.com',
		});
		expect(env.ADDRESS_HEADER).toBe('X-Forwarded-For');
		expect(env.KINDE_AUDIENCE).toBe('https://api.example.com');
		expect(env.XFF_DEPTH).toBe(1);
	});
});
