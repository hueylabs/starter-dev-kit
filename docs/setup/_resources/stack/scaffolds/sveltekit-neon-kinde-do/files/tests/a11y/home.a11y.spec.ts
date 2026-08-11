import { test } from '@playwright/test';
import { checkA11y, injectAxe } from 'axe-playwright';

/**
 * WCAG checks via axe — run locally: `pnpm test:a11y` (starts dev server).
 * In CI: runs after `pnpm build` against `pnpm preview` (see playwright.config.ts).
 * Add specs per public route; auth-gated pages need a logged-in storageState.
 */
test.describe('Accessibility', () => {
	test('home page has no axe violations', async ({ page }) => {
		await page.goto('/');
		await injectAxe(page);
		await checkA11y(page, undefined, {
			detailedReport: true,
			detailedReportOptions: { html: true },
		});
	});
});
