import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { env } from '$lib/server/env';

/**
 * Neon + Drizzle client (pooled HTTP driver for serverless / App Platform).
 * Use DATABASE_URL with Neon's pooler hostname in deployed environments.
 *
 * App-level ownership checks remain mandatory (`security-core` §2) — this client
 * does not provide session-GUC RLS (see `withRlsContext`).
 */
const sqlClient = neon(env.DATABASE_URL);
export const db = drizzle(sqlClient);

/**
 * neon-http cannot run interactive transactions or sticky session GUCs for RLS.
 * Calling this throws — use the Row Level Security agent + WebSocket/`Pool`
 * pattern (or Neon's session-mode driver) before relying on `set_config` RLS.
 *
 * Until then: enforce ownership in application code on every mutation/query.
 */
export async function withRlsContext<T>(
	userId: string,
	fn: (tx: typeof db) => Promise<T>
): Promise<T> {
	void userId;
	void fn;
	throw new Error(
		'withRlsContext is not supported with the neon-http driver (no session-GUC RLS). ' +
			'Use app-level ownership checks, or switch to a WebSocket/Pool Drizzle client and ' +
			'follow the Row Level Security agent for SET LOCAL / transaction patterns.'
	);
}

/**
 * Service-role connection for migrations/admin only — never use in request handlers.
 */
export function getServiceDb() {
	const url = env.DATABASE_SERVICE_URL;
	if (!url) {
		throw new Error('DATABASE_SERVICE_URL is not configured');
	}
	return drizzle(neon(url));
}
