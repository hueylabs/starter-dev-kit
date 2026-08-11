import { createHmac } from 'node:crypto';
import { env } from '$lib/server/env';

/**
 * HMAC pseudonym for emails — use for rate-limit keys and logs (`emailHash`), never raw email.
 * Limiter key pattern: `email:${hashEmail(normalizedEmail)}`
 */
export function hashEmail(email: string): string {
	const normalized = email.trim().toLowerCase();
	return createHmac('sha256', env.IP_HASH_SECRET)
		.update(`email:${normalized}`)
		.digest('hex')
		.slice(0, 16);
}
