import { describe, it, expect } from 'vitest';

/** Mirrors hooks.server.ts rate-limit path routing (keep in sync). */
function shouldApplyAuthRateLimit(path: string): boolean {
	return path.startsWith('/api/auth/') && !path.includes('kinde_callback');
}

function shouldApplyGlobalApiRateLimit(path: string): boolean {
	const isApiRoute = path.startsWith('/api/');
	const isAuthRoute = path.startsWith('/api/auth/');
	const isKindeCallback = path.includes('kinde_callback');
	const isSvelteKitInternal = path.startsWith('/_app/');
	return isApiRoute && !isAuthRoute && !isKindeCallback && !isSvelteKitInternal;
}

describe('hooks rate-limit path routing', () => {
	it('applies auth limiter to login routes but not OAuth callback', () => {
		expect(shouldApplyAuthRateLimit('/api/auth/login')).toBe(true);
		expect(shouldApplyAuthRateLimit('/api/auth/kinde_callback')).toBe(false);
	});

	it('applies global API limiter to /api/v1 but not auth or internal', () => {
		expect(shouldApplyGlobalApiRateLimit('/api/v1/chat')).toBe(true);
		expect(shouldApplyGlobalApiRateLimit('/api/auth/login')).toBe(false);
		expect(shouldApplyGlobalApiRateLimit('/_app/immutable/chunk.js')).toBe(false);
	});
});
