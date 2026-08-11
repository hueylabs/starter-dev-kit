import { test, expect } from '@playwright/test';

/**
 * Smoke tests — run against a bootstrapped app with dev server (`pnpm dev`).
 * Skipped in CI when TEST_BASE_URL is unset and no webServer is configured.
 */
test.describe('Security smoke', () => {
	test('chat API returns 401 without session', async ({ request }) => {
		const response = await request.post('/api/v1/chat', {
			headers: { 'Content-Type': 'application/json' },
			data: {
				model: 'gpt-4o-mini',
				messages: [{ role: 'user', content: 'Hi' }],
			},
		});
		expect(response.status()).toBe(401);
		const body = await response.json();
		expect(body.error?.code).toBe('UNAUTHORIZED');
	});
});
