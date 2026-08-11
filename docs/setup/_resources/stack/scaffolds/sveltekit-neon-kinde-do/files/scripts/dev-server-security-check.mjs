#!/usr/bin/env node
/**
 * Dynamic dev security smoke — hits the running dev server (pentest step 4, safe subset).
 */
/** Always expected from hooks.server.ts securityHeaders */
const REQUIRED_HEADERS = [
	'content-security-policy',
	'x-frame-options',
	'x-content-type-options',
	'referrer-policy',
	'permissions-policy',
];

/** HSTS is omitted when NODE_ENV=development — required on staging/production */
const HSTS_HEADER = 'strict-transport-security';

function parseArgs() {
	const idx = process.argv.indexOf('--base');
	const base = idx >= 0 ? process.argv[idx + 1] : 'http://127.0.0.1:5173';
	return base.replace(/\/$/, '');
}

/** @param {string} name */
function headerPresent(headers, name) {
	return [...headers.keys()].some((k) => k.toLowerCase() === name);
}

/**
 * @param {string} label
 * @param {() => Promise<void>} fn
 */
async function check(label, fn) {
	try {
		await fn();
		console.log(`  ✅ ${label}`);
	} catch (err) {
		const msg = err instanceof Error ? err.message : String(err);
		console.error(`  ❌ ${label}: ${msg}`);
		throw err;
	}
}

async function main() {
	if (process.env.SKIP_DEV_PREFLIGHT === '1' || process.env.DEV_PREFLIGHT_SKIP_DYNAMIC === '1') {
		process.exit(0);
	}

	const base = parseArgs();
	console.log(`\n🔒 Dev security smoke (dynamic) — ${base}\n`);

	await check('GET /health returns 200', async () => {
		const res = await fetch(`${base}/health`);
		if (!res.ok) throw new Error(`status ${res.status}`);
		const body = await res.json();
		if (body.status !== 'ok') throw new Error(JSON.stringify(body));
	});

	await check('Security headers on GET /', async () => {
		const res = await fetch(base);
		const missing = REQUIRED_HEADERS.filter((h) => !headerPresent(res.headers, h));
		if (missing.length > 0) {
			throw new Error(`missing: ${missing.join(', ')}`);
		}
		const isLocal =
			base.includes('127.0.0.1') ||
			base.includes('localhost') ||
			process.env.NODE_ENV === 'development';
		if (!isLocal && !headerPresent(res.headers, HSTS_HEADER)) {
			throw new Error(`missing: ${HSTS_HEADER} (expected outside local development)`);
		}
	});

	await check('POST /api/v1/chat returns 401 without session', async () => {
		const res = await fetch(`${base}/api/v1/chat`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Origin: base },
			body: JSON.stringify({
				model: 'gpt-4o-mini',
				messages: [{ role: 'user', content: 'Hi' }],
			}),
		});
		if (res.status !== 401) throw new Error(`expected 401, got ${res.status}`);
		const body = await res.json();
		if (body.error?.code !== 'UNAUTHORIZED') {
			throw new Error(`expected UNAUTHORIZED, got ${JSON.stringify(body)}`);
		}
	});

	console.log('\n✅ Dynamic dev security smoke passed\n');
}

main().catch(() => {
	console.error('\n❌ Dynamic dev security checks failed.');
	console.error('   Fix issues, or set SKIP_DEV_PREFLIGHT=1 to bypass all dev checks.\n');
	process.exit(1);
});
