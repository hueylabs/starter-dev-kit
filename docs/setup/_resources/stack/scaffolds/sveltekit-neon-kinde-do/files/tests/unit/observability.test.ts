import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { scrubSentryEvent } from '$lib/server/observability/sentry-scrub';
import { REDACT_PATHS } from '$lib/server/observability/redactPaths';
import type { Event } from '@sentry/sveltekit';

describe('serializeError', () => {
	beforeEach(() => {
		vi.resetModules();
	});

	afterEach(() => {
		vi.doUnmock('$lib/server/env');
	});

	it('omits stack in production', async () => {
		vi.doMock('$lib/server/env', () => ({
			env: { NODE_ENV: 'production' },
		}));
		const { serializeError } = await import('$lib/server/observability/serializeError');
		const err = new Error('provider returned sensitive body');
		err.stack = 'Error: at secret.ts:1:1';
		const serialized = serializeError(err);
		expect(serialized.stack).toBeUndefined();
		expect(serialized.message).toContain('provider');
	});

	it('includes stack outside production', async () => {
		vi.doMock('$lib/server/env', () => ({
			env: { NODE_ENV: 'development' },
		}));
		const { serializeError } = await import('$lib/server/observability/serializeError');
		const err = new Error('dev failure');
		err.stack = 'Error: dev';
		const serialized = serializeError(err);
		expect(serialized.stack).toBe('Error: dev');
	});

	it('truncates long messages', async () => {
		vi.doMock('$lib/server/env', () => ({
			env: { NODE_ENV: 'production' },
		}));
		const { serializeError } = await import('$lib/server/observability/serializeError');
		const long = 'x'.repeat(300);
		const serialized = serializeError(new Error(long));
		expect(serialized.message.length).toBeLessThanOrEqual(201);
	});
});

describe('scrubSentryEvent', () => {
	it('removes auth headers and redacts body fields', () => {
		const event = {
			request: {
				headers: {
					authorization: 'Bearer secret',
					cookie: 'session=abc',
					'content-type': 'application/json',
				},
				data: { email: 'user@example.com', password: 'pw' },
				url: 'https://app.example/api?token=abc&email=user@example.com',
			},
			user: { id: 'u1', email: 'user@example.com', username: 'alice' },
			extra: { apiKey: 'key-123' },
		} as unknown as Event;

		const scrubbed = scrubSentryEvent(event);
		expect(scrubbed.request?.headers?.authorization).toBeUndefined();
		expect(scrubbed.request?.headers?.cookie).toBeUndefined();
		expect((scrubbed.request?.data as Record<string, unknown>).email).toBe('[REDACTED]');
		expect(scrubbed.user).toEqual({ id: 'u1' });
		expect((scrubbed.extra as Record<string, unknown>).apiKey).toBe('[REDACTED]');
		expect(scrubbed.request?.url).toContain('token=%5BREDACTED%5D');
	});
});

describe('REDACT_PATHS', () => {
	it('includes nested email paths', () => {
		expect(REDACT_PATHS).toContain('*.email');
		expect(REDACT_PATHS).toContain('email');
	});
});
