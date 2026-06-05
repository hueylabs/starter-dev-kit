import { createHmac } from 'node:crypto';
import { env } from '$lib/server/env';

/** HMAC-SHA256 pseudonym for IPs — never log raw IPs when avoidable. */
export function hashIp(ip: string): string {
	return createHmac('sha256', env.IP_HASH_SECRET).update(ip).digest('hex').slice(0, 16);
}
