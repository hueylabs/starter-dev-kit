import { describe, it, expect } from 'vitest';
import {
	isAuthLogoutPath,
	isKindeCallbackPath,
	shouldLogApiClientError,
} from '../../src/lib/server/hooks-paths';

describe('hooks-paths', () => {
	it('detects Kinde OAuth callback', () => {
		expect(isKindeCallbackPath('/api/auth/kinde_callback')).toBe(true);
		expect(isKindeCallbackPath('/api/v1/chat')).toBe(false);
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
});
