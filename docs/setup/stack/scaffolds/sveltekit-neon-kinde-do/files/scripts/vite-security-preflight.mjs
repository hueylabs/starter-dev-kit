/**
 * Vite plugin — runs HTTP security smoke when the dev server starts listening.
 * Add to vite.config.ts: import { securityPreflightPlugin } from './scripts/vite-security-preflight.mjs';
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @returns {import('vite').Plugin}
 */
export function securityPreflightPlugin() {
	let running = false;

	return {
		name: 'security-preflight',
		configureServer(server) {
			const runChecks = () => {
				if (
					running ||
					process.env.SKIP_DEV_PREFLIGHT === '1' ||
					process.env.CI === 'true' ||
					process.env.DEV_PREFLIGHT_SKIP_DYNAMIC === '1'
				) {
					return;
				}

				const addr = server.httpServer?.address();
				if (!addr || typeof addr !== 'object') return;

				running = true;
				const host = addr.address === '::' || addr.address === '0.0.0.0' ? '127.0.0.1' : addr.address;
				const base = `http://${host}:${addr.port}`;

				const child = spawn(
					process.execPath,
					[path.join(__dirname, 'dev-server-security-check.mjs'), '--base', base],
					{ stdio: 'inherit', env: process.env }
				);

				child.on('exit', (code) => {
					running = false;
					if (code !== 0) {
						console.error('\n❌ Dev server security smoke failed — shutting down.\n');
						server.httpServer?.close();
						process.exit(1);
					}
				});
			};

			server.httpServer?.on('listening', runChecks);
			server.httpServer?.on('close', () => {
				running = false;
			});
		},
	};
}
