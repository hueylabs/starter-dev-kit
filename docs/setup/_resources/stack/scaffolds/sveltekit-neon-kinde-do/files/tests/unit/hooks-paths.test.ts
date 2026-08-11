import { describe, it, expect } from 'vitest';
import {
	isAuthLogoutPath,
	isKindeCallbackPath,
	shouldApplyAuthRateLimit,
	shouldApplyGlobalApiRateLimit,
	shouldLogApiClientError,
} from '../../src/lib/server/hooks-paths';

describe('hooks-paths', () => {
	describe('isKindeCallbackPath', () => {
		it('matches the real Kinde OAuth callback', () => {
			expect(isKindeCallbackPath('/api/auth/kinde_callback')).toBe(true);
		});

		it('does not substring-match a different endpoint that merely contains the string', () => {
			expect(isKindeCallbackPath('/api/v1/kinde_callback')).toBe(false);
			expect(isKindeCallbackPath('/api/webhooks/kinde_callback')).toBe(false);
		});

		it('does not match unrelated API routes', () => {
			expect(isKindeCallbackPath('/api/v1/chat')).toBe(false);
		});
	});

	it('detects auth logout routes', () => {
		expect(isAuthLogoutPath('/api/auth/logout')).toBe(true);
		expect(isAuthLogoutPath('/api/auth/login')).toBe(false);
	});

	it('logs API 4xx except 404', () => {
		expect(shouldLogApiClientError('/api/v1/chat', 401)).toBe(true);
		expect(shouldLogApiClientError('/api/v1/chat', 404)).toBe(false);
		expect(shouldLogApiClientError('/posts', 403)).toBe(false);
	});

	describe('shouldApplyAuthRateLimit', () => {
		it('applies to login routes but not the OAuth callback', () => {
			expect(shouldApplyAuthRateLimit('/api/auth/login')).toBe(true);
			expect(shouldApplyAuthRateLimit('/api/auth/kinde_callback')).toBe(false);
		});

		it('does not substring-match a lookalike path outside /api/auth/', () => {
			expect(shouldApplyAuthRateLimit('/api/v1/kinde_callback')).toBe(false);
		});
	});

	describe('shouldApplyGlobalApiRateLimit', () => {
		it('applies to /api/v1 but not auth or SvelteKit internals', () => {
			expect(shouldApplyGlobalApiRateLimit('/api/v1/chat')).toBe(true);
			expect(shouldApplyGlobalApiRateLimit('/api/auth/login')).toBe(false);
			expect(shouldApplyGlobalApiRateLimit('/_app/immutable/chunk.js')).toBe(false);
		});

		it('excludes the real Kinde callback but not lookalike paths outside /api/auth/', () => {
			expect(shouldApplyGlobalApiRateLimit('/api/auth/kinde_callback')).toBe(false);
			expect(shouldApplyGlobalApiRateLimit('/api/webhooks/kinde_callback')).toBe(true);
		});
	});
});
