import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '$lib/server/env';
import {
	isAuthLogoutPath,
	isKindeCallbackPath,
	shouldLogApiClientError,
} from '$lib/server/hooks-paths';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

describe('dev security preflight', () => {
	it('validates env via Zod at import', () => {
		expect(env.NODE_ENV).toBe('test');
		expect(env.KINDE_CLIENT_ID.length).toBeGreaterThan(0);
		expect(env.KINDE_ISSUER_URL.length).toBeGreaterThan(0);
		expect(env.IP_HASH_SECRET.length).toBeGreaterThanOrEqual(32);
	});

	it('ships hooks.server.ts with auth, rate limits, and headers', () => {
		const hooks = fs.readFileSync(path.join(root, 'src/hooks.server.ts'), 'utf8');
		expect(hooks).toMatch(/sessionHooks/);
		expect(hooks).toMatch(/rateLimitHandle/);
		expect(hooks).toMatch(/securityHeaders/);
		expect(hooks).toMatch(/Content-Security-Policy/);
		expect(hooks).toMatch(/requestIdHandle/);
		expect(hooks).toMatch(/assignRequestId/);
		expect(hooks).toMatch(/serializeError/);
		expect(hooks).toMatch(/scrubSentryEvent/);
		expect(hooks).toMatch(/X-Request-Id/);
		expect(hooks).toMatch(/sendDefaultPii:\s*false/);
	});

	it('ships /health endpoint', () => {
		expect(fs.existsSync(path.join(root, 'src/routes/health/+server.ts'))).toBe(true);
	});

	it('chat API uses requireApiAuth', () => {
		const chat = fs.readFileSync(
			path.join(root, 'src/routes/api/v1/chat/+server.ts'),
			'utf8'
		);
		expect(chat).toMatch(/requireApiAuth/);
		expect(chat).toMatch(/assertSameOrigin/);
	});

	it('example app route actions each call requireAuth AND a rate limiter (not just file-level)', () => {
		const example = fs.readFileSync(
			path.join(root, 'src/routes/(app)/example/+page.server.ts'),
			'utf8'
		);
		const actionBodies = extractActionBodies(example);
		expect(Object.keys(actionBodies).length).toBeGreaterThan(0);
		const limiterPattern =
			/\w*Limiter\.limit\(|apiLimiter|authLimiter|contactLimiter|publicLimiter|uploadLimiter|magicLinkLimiter/;
		for (const [name, body] of Object.entries(actionBodies)) {
			expect(body, `action "${name}" missing requireAuth/requireAdmin`).toMatch(
				/requireAuth|requireAdmin/
			);
			expect(body, `action "${name}" missing a rate limiter`).toMatch(limiterPattern);
		}
	});
});

describe('hooks path helpers', () => {
	it('identifies Kinde callback paths', () => {
		expect(isKindeCallbackPath('/api/auth/kinde_callback')).toBe(true);
		expect(isKindeCallbackPath('/api/v1/chat')).toBe(false);
	});

	it('identifies logout paths', () => {
		expect(isAuthLogoutPath('/api/auth/logout')).toBe(true);
	});

	it('logs API client errors except 404', () => {
		expect(shouldLogApiClientError('/api/v1/chat', 401)).toBe(true);
		expect(shouldLogApiClientError('/api/v1/chat', 404)).toBe(false);
	});
});

/** Extracts `{ key: async (...) => { ... } }` bodies from a SvelteKit `export const actions = {...}` block. */
function extractActionBodies(content: string): Record<string, string> {
	const actionsMatch = content.match(/export\s+const\s+actions\s*(?::\s*Actions)?\s*=\s*\{/);
	if (!actionsMatch || actionsMatch.index === undefined) return {};

	const openBraceIndex = actionsMatch.index + actionsMatch[0].length - 1;
	const actionsBlock = extractBalanced(content, openBraceIndex, '{', '}');

	const bodies: Record<string, string> = {};
	const keyRegex = /([A-Za-z0-9_$]+)\s*:\s*(?:async\s+)?(?:function\s*)?\(/g;
	let depth = 0;
	for (let i = 0; i < actionsBlock.length; i++) {
		const ch = actionsBlock[i];
		if (ch === '{') {
			depth++;
			continue;
		}
		if (ch === '}') {
			depth--;
			continue;
		}
		if (depth !== 1) continue;

		keyRegex.lastIndex = i;
		const m = keyRegex.exec(actionsBlock);
		if (!m || m.index !== i) continue;
		const key = m[1];
		if (!key) continue;

		const parenOpen = i + m[0].length - 1;
		const parenClose = findMatchingIndex(actionsBlock, parenOpen, '(', ')');
		if (parenClose === -1) continue;

		const bodyOpen = actionsBlock.indexOf('{', parenClose + 1);
		if (bodyOpen === -1) continue;

		const body = extractBalanced(actionsBlock, bodyOpen, '{', '}');
		bodies[key] = body;
		i = bodyOpen + body.length - 1;
	}
	return bodies;
}

function extractBalanced(
	content: string,
	startIndex: number,
	openChar: string,
	closeChar: string
): string {
	const end = findMatchingIndex(content, startIndex, openChar, closeChar);
	return end === -1 ? content.slice(startIndex) : content.slice(startIndex, end + 1);
}

function findMatchingIndex(
	content: string,
	openIndex: number,
	openChar: string,
	closeChar: string
): number {
	let depth = 0;
	for (let i = openIndex; i < content.length; i++) {
		if (content[i] === openChar) depth++;
		else if (content[i] === closeChar) {
			depth--;
			if (depth === 0) return i;
		}
	}
	return -1;
}
