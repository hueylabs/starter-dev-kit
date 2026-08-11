import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { appVersion } from '$lib/server/app-version';
import { env } from '$lib/server/env';

/**
 * Liveness/readiness for DigitalOcean App Platform and dev security preflight.
 * Extend with DB ping when `$lib/server/db` exists — see infra-do agent.
 */
export const GET: RequestHandler = async () => {
	// Importing env confirms Zod validation ran at module load
	void env.NODE_ENV;
	return json({
		status: 'ok',
		version: appVersion,
		timestamp: new Date().toISOString(),
	});
};
