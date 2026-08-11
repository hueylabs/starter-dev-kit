import { describe, it, expect } from 'vitest';
import {
	shouldApplyAuthRateLimit,
	shouldApplyGlobalApiRateLimit,
} from '../../src/lib/server/hooks-paths';

/** Exercises the same real helpers hooks.server.ts uses for rate-limit routing (see hooks-paths.test.ts for path-matching edge cases). */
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
