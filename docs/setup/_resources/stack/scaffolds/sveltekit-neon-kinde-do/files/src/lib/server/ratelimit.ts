import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { env } from '$lib/server/env';

const redis = new Redis({
	url: env.UPSTASH_REDIS_REST_URL,
	token: env.UPSTASH_REDIS_REST_TOKEN,
});

/** Auth routes (login, register, reset) — 5 per IP per 15 minutes */
export const authLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.fixedWindow(5, '15 m'),
	analytics: true,
	prefix: 'rl:auth',
});

/** Authenticated API — 100 per user per minute */
export const apiLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.slidingWindow(100, '1 m'),
	analytics: true,
	prefix: 'rl:api',
});

/** Unauthenticated API — 20 per IP per minute */
export const publicLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.slidingWindow(20, '1 m'),
	analytics: true,
	prefix: 'rl:public',
});

/** File uploads — 10 per user per hour */
export const uploadLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.fixedWindow(10, '1 h'),
	analytics: true,
	prefix: 'rl:upload',
});

/** Contact / email forms — 3 per IP per hour (stacks/sveltekit-neon-kinde-do.mdc §9). For email keys use hashEmail() — never log raw email. */
export const contactLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.fixedWindow(3, '1 h'),
	analytics: true,
	prefix: 'rl:contact',
});

/** Magic link / OTP — 3 per email per hour. Limiter key: `email:${hashEmail(email)}`; log `emailHash` only. */
export const magicLinkLimiter = new Ratelimit({
	redis,
	limiter: Ratelimit.fixedWindow(3, '1 h'),
	analytics: true,
	prefix: 'rl:magic-link',
});
