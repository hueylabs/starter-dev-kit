import { Redis } from '@upstash/redis';
import { env } from '$lib/server/env';
import { ServiceError } from '$lib/server/errors';

const redis = new Redis({
	url: env.UPSTASH_REDIS_REST_URL,
	token: env.UPSTASH_REDIS_REST_TOKEN,
});

export class LlmQuotaExceededError extends ServiceError {
	constructor() {
		super('LLM_QUOTA_EXCEEDED', 'Daily usage limit reached. Try again tomorrow.');
	}
}

function dailyKey(userId: string): string {
	const day = new Date().toISOString().slice(0, 10);
	return `llm:tokens:${userId}:${day}`;
}

function secondsUntilUtcMidnight(): number {
	const now = new Date();
	const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
	return Math.ceil((midnight.getTime() - now.getTime()) / 1000);
}

/**
 * Atomically reserve estimated tokens (INCRBY). Rolls back on cap exceeded or releaseQuota.
 */
export async function reserveQuota(userId: string, estimatedTokens: number): Promise<void> {
	if (env.LLM_KILL_SWITCH) {
		throw new ServiceError('LLM_DISABLED', 'AI features are temporarily unavailable.');
	}

	const key = dailyKey(userId);
	const newUsed = await redis.incrby(key, estimatedTokens);
	await redis.expire(key, secondsUntilUtcMidnight());

	if (newUsed > env.LLM_DAILY_TOKEN_CAP) {
		await redis.incrby(key, -estimatedTokens);
		throw new LlmQuotaExceededError();
	}
}

/** Release a reservation when the request fails before completion. */
export async function releaseQuota(userId: string, reservedTokens: number): Promise<void> {
	if (reservedTokens <= 0) return;
	await redis.incrby(dailyKey(userId), -reservedTokens);
}

/** Adjust usage after completion: actual may differ from the reserved estimate. */
export async function reconcileQuota(
	userId: string,
	reservedTokens: number,
	actualTokens: number
): Promise<void> {
	const delta = actualTokens - reservedTokens;
	if (delta === 0) return;
	const key = dailyKey(userId);
	await redis.incrby(key, delta);
	await redis.expire(key, secondsUntilUtcMidnight());
}

export async function getUsageToday(userId: string): Promise<number> {
	return Number((await redis.get(dailyKey(userId))) ?? 0);
}
