import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.TEST_BASE_URL ?? 'http://localhost:5173';
const isCI = !!process.env.CI;
const runA11y = process.env.PLAYWRIGHT_A11Y === '1';

/** Start local server when not targeting staging (TEST_BASE_URL). */
function shouldStartWebServer(): boolean {
	if (process.env.TEST_BASE_URL) return false;
	if (runA11y) return true;
	return !isCI;
}

export default defineConfig({
	fullyParallel: true,
	forbidOnly: isCI,
	retries: isCI ? 2 : 0,
	workers: isCI ? 1 : undefined,
	reporter: [['html', { open: 'never' }]],
	use: {
		baseURL,
		trace: 'on-first-retry',
	},
	projects: [
		{ name: 'e2e', testDir: 'tests/e2e' },
		{ name: 'a11y', testDir: 'tests/a11y' },
	],
	webServer: shouldStartWebServer()
		? {
				command: isCI && runA11y ? 'pnpm preview' : 'pnpm dev',
				url: baseURL,
				reuseExistingServer: !isCI,
			}
		: undefined,
});
