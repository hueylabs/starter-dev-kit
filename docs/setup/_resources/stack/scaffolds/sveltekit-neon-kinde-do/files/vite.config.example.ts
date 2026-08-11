import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { securityPreflightPlugin } from './scripts/vite-security-preflight.mjs';

export default defineConfig({
	plugins: [
		sveltekit(),
		/** HTTP security smoke when dev server listens — see docs/setup/_resources/guides/dev-security-preflight.md */
		securityPreflightPlugin(),
	],
});
