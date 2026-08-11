#!/usr/bin/env node
/**
 * Runs before `vite dev` — static audit + security Vitest suite.
 * Dynamic HTTP checks run when the server listens (vite-security-preflight plugin).
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

if (process.env.SKIP_DEV_PREFLIGHT === '1' || process.env.CI === 'true') {
	console.log('⏭️  Dev security preflight skipped (SKIP_DEV_PREFLIGHT or CI)\n');
	process.exit(0);
}

function run(label, cmd, args) {
	console.log(`▶ ${label}`);
	const result = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', env: process.env });
	if (result.status !== 0) {
		console.error(`\n❌ ${label} failed.\n`);
		process.exit(result.status ?? 1);
	}
}

console.log('\n🔒 Dev security preflight (pre-start)\n');

run('Static security audit', process.execPath, [
	path.join(__dirname, 'security-static-audit.mjs'),
]);

const vitestArgs = ['exec', 'vitest', 'run', 'tests/security'];
const runner = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm';
let vitest = spawnSync(runner, vitestArgs, { cwd: ROOT, stdio: 'inherit', env: process.env });

if (vitest.error?.code === 'ENOENT') {
	vitest = spawnSync('npx', ['vitest', 'run', 'tests/security'], {
		cwd: ROOT,
		stdio: 'inherit',
		env: process.env,
	});
}

if (vitest.status !== 0) {
	console.error('\n❌ Security Vitest suite failed.\n');
	process.exit(vitest.status ?? 1);
}

console.log('\n✅ Pre-start checks passed — starting dev server');
console.log('   (HTTP security smoke runs when the server is listening)\n');
