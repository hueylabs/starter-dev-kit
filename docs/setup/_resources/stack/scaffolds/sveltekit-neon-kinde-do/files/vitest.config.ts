import { defineConfig } from 'vitest/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	resolve: {
		alias: {
			$lib: path.resolve(dir, 'src/lib'),
			'$env/dynamic/private': path.resolve(dir, 'tests/mocks/env-private.ts'),
			'$env/static/public': path.resolve(dir, 'tests/mocks/env-public.ts'),
		},
	},
	test: {
		include: ['src/**/*.{test,spec}.ts', 'tests/**/*.{test,spec}.ts'],
		exclude: ['tests/e2e/**', 'tests/a11y/**', 'node_modules/**'],
		environment: 'node',
		setupFiles: ['tests/setup-env.ts'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json-summary'],
			include: ['src/lib/**'],
			thresholds: {
				lines: 80,
				functions: 80,
				branches: 75,
				statements: 80,
			},
		},
	},
});
