#!/usr/bin/env node
/**
 * Static security recon — runs before `vite dev` (pentest step 1, automated).
 * @see docs/setup/guides/dev-security-preflight.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

/** @type {{ severity: 'error' | 'warn'; message: string; file?: string }[]} */
const findings = [];

function fail(severity, message, file) {
	findings.push({ severity, message, file });
}

function walk(dir, acc = []) {
	if (!fs.existsSync(dir)) return acc;
	for (const name of fs.readdirSync(dir)) {
		const full = path.join(dir, name);
		const st = fs.statSync(full);
		if (st.isDirectory()) walk(full, acc);
		else acc.push(full);
	}
	return acc;
}

function rel(file) {
	return path.relative(ROOT, file);
}

function read(file) {
	return fs.readFileSync(file, 'utf8');
}

function isClientRouteModule(file) {
	return (
		(file.endsWith('+page.ts') || file.endsWith('+layout.ts')) &&
		!file.endsWith('.server.ts')
	);
}

function auditRoutes() {
	const routesDir = path.join(SRC, 'routes');
	if (!fs.existsSync(routesDir)) {
		fail('warn', 'src/routes/ missing — skip route audit');
		return;
	}

	const files = walk(routesDir).filter((f) => /\.(ts|js|svelte)$/.test(f));

	for (const file of files) {
		const content = read(file);
		const r = rel(file);

		if (content.includes('csrfCheck: false')) {
			fail('error', 'csrfCheck: false is forbidden', r);
		}

		if (file.endsWith('.svelte') && content.includes('{@html')) {
			const hasSanitize =
				/dompurify|isomorphic-dompurify|sanitize/i.test(content) ||
				/SECURITY:\s*sanitized/i.test(content);
			if (!hasSanitize) {
				fail('error', '{@html} without documented server-side sanitisation', r);
			}
		}

		if (isClientRouteModule(file)) {
			if (/\$env\/(static|dynamic)\/private/.test(content)) {
				fail('error', 'Private $env imported in client route module', r);
			}
		}

		if (file.endsWith('+page.server.ts') && /\bactions\s*:/.test(content)) {
			if (!/requireAuth|requireAdmin/.test(content)) {
				fail('error', 'Form actions without requireAuth/requireAdmin', r);
			}
		}

		if (file.endsWith('+server.ts') && !r.includes('health')) {
			const isPublicHealth = r.includes('routes/health/');
			if (isPublicHealth) continue;
			if (!/requireApiAuth|requireAuth|requireAdmin/.test(content)) {
				fail(
					'error',
					'API +server.ts should call requireApiAuth, requireAuth, or requireAdmin',
					r
				);
			}
			if (
				/\b(POST|PUT|PATCH|DELETE)\b/.test(content) &&
				!r.includes('api/auth') &&
				!content.includes('assertSameOrigin')
			) {
				fail('warn', 'State-changing API handler missing assertSameOrigin', r);
			}
		}
	}
}

function auditHooks() {
	const hooks = path.join(SRC, 'hooks.server.ts');
	if (!fs.existsSync(hooks)) {
		fail('error', 'Missing src/hooks.server.ts');
		return;
	}
	const content = read(hooks);
	if (!/securityHeaders|X-Frame-Options|Content-Security-Policy/.test(content)) {
		fail('error', 'hooks.server.ts missing security header middleware', 'src/hooks.server.ts');
	}
	if (!/rateLimitHandle|authLimiter|apiLimiter/.test(content)) {
		fail('error', 'hooks.server.ts missing rate limiting', 'src/hooks.server.ts');
	}
	if (!/handleAuth/.test(content)) {
		fail('error', 'hooks.server.ts missing Kinde handleAuth', 'src/hooks.server.ts');
	}
	if (!/requestIdHandle|assignRequestId/.test(content)) {
		fail('error', 'hooks.server.ts missing request correlation ID', 'src/hooks.server.ts');
	}
	if (!/scrubSentryEvent|sendDefaultPii:\s*false/.test(content)) {
		fail('warn', 'hooks.server.ts missing Sentry PII hardening', 'src/hooks.server.ts');
	}
}

const RISKY_LOG_KEYS = ['email', 'password', 'title', 'content', 'message', 'body'];

function auditLoggingPii() {
	const files = walk(SRC).filter((f) => /\.(ts|js)$/.test(f) && !f.includes('observability/'));
	for (const file of files) {
		const content = read(file);
		const r = rel(file);
		for (const match of content.matchAll(/logger\.(info|warn|error|debug)\(/g)) {
			const start = match.index ?? 0;
			const slice = content.slice(start, start + 220);
			for (const key of RISKY_LOG_KEYS) {
				const pattern = new RegExp(`\\b${key}\\s*:`);
				if (pattern.test(slice)) {
					fail(
						'warn',
						`logger call may include PII field "${key}" — use opaque IDs or enums`,
						r
					);
					break;
				}
			}
		}
	}
}

function auditEnv() {
	const envFile = path.join(SRC, 'lib/server/env.ts');
	if (!fs.existsSync(envFile)) {
		fail('error', 'Missing src/lib/server/env.ts');
		return;
	}
	const content = read(envFile);
	if (!/z\.object|\.parse\(/.test(content)) {
		fail('error', 'env.ts should validate with Zod .parse()', 'src/lib/server/env.ts');
	}
}

function auditHealthRoute() {
	const health = path.join(SRC, 'routes/health/+server.ts');
	if (!fs.existsSync(health)) {
		fail('warn', 'Missing src/routes/health/+server.ts (deploy health checks expect it)');
	}
}

function printAttackSurface() {
	const routesDir = path.join(SRC, 'routes');
	if (!fs.existsSync(routesDir)) return;
	const endpoints = walk(routesDir).filter((f) => f.endsWith('+server.ts'));
	if (endpoints.length === 0) return;
	console.log('Attack surface (+server.ts):');
	for (const file of endpoints.sort()) {
		console.log(`  • ${rel(file)}`);
	}
	console.log('');
}

function main() {
	console.log('Static security audit\n');
	auditEnv();
	auditHooks();
	auditHealthRoute();
	auditRoutes();
	auditLoggingPii();
	printAttackSurface();

	const errors = findings.filter((f) => f.severity === 'error');
	const warns = findings.filter((f) => f.severity === 'warn');

	for (const f of warns) {
		console.warn(`⚠️  ${f.message}${f.file ? ` (${f.file})` : ''}`);
	}
	for (const f of errors) {
		console.error(`❌ ${f.message}${f.file ? ` (${f.file})` : ''}`);
	}

	if (errors.length > 0) {
		console.error(`\n${errors.length} error(s) — dev server will not start.\n`);
		process.exit(1);
	}

	console.log('✅ Static security audit passed\n');
	if (warns.length > 0) {
		console.log(`(${warns.length} warning(s) — review before release)\n`);
	}
}

main();
