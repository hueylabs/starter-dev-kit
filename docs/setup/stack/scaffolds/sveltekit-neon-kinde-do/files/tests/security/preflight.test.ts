import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '$lib/server/env';
import {
	isAuthLogoutPath,
	isKindeCallbackPath,
	shouldLogApiClientError,
} from '$lib/server/hooks-paths';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

describe('dev security preflight', () => {
	it('validates env via Zod at import', () => {
		expect(env.NODE_ENV).toBe('test');
		expect(env.PUBLIC_KINDE_CLIENT_ID.length).toBeGreaterThan(0);
		expect(env.IP_HASH_SECRET.length).toBeGreaterThanOrEqual(32);
	});

	it('ships hooks.server.ts with auth, rate limits, and headers', () => {
		const hooks = fs.readFileSync(path.join(root, 'src/hooks.server.ts'), 'utf8');
		expect(hooks).toMatch(/handleAuth/);
		expect(hooks).toMatch(/rateLimitHandle/);
		expect(hooks).toMatch(/securityHeaders/);
		expect(hooks).toMatch(/Content-Security-Policy/);
		expect(hooks).toMatch(/requestIdHandle/);
		expect(hooks).toMatch(/assignRequestId/);
		expect(hooks).toMatch(/serializeError/);
		expect(hooks).toMatch(/scrubSentryEvent/);
		expect(hooks).toMatch(/X-Request-Id/);
		expect(hooks).toMatch(/sendDefaultPii:\s*false/);
	});

	it('ships /health endpoint', () => {
		expect(fs.existsSync(path.join(root, 'src/routes/health/+server.ts'))).toBe(true);
	});

	it('chat API uses requireApiAuth', () => {
		const chat = fs.readFileSync(
			path.join(root, 'src/routes/api/v1/chat/+server.ts'),
			'utf8'
		);
		expect(chat).toMatch(/requireApiAuth/);
		expect(chat).toMatch(/assertSameOrigin/);
	});

	it('example app route uses requireAuth on actions', () => {
		const example = fs.readFileSync(
			path.join(root, 'src/routes/(app)/example/+page.server.ts'),
			'utf8'
		);
		expect(example).toMatch(/requireAuth/);
	});
});

describe('hooks path helpers', () => {
	it('identifies Kinde callback paths', () => {
		expect(isKindeCallbackPath('/api/auth/kinde_callback')).toBe(true);
		expect(isKindeCallbackPath('/api/v1/chat')).toBe(false);
	});

	it('identifies logout paths', () => {
		expect(isAuthLogoutPath('/api/auth/logout')).toBe(true);
	});

	it('logs API client errors except 404', () => {
		expect(shouldLogApiClientError('/api/v1/chat', 401)).toBe(true);
		expect(shouldLogApiClientError('/api/v1/chat', 404)).toBe(false);
	});
});
