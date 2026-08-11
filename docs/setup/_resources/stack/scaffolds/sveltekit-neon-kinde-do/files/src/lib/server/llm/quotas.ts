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
	const midnight = new Date(
		Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
	);
	return Math.ceil((midnight.getTime() - now.getTime()) / 1000);
}

/**
 * Atomically reserve tokens: reject if current + requested would exceed the daily cap.
 * Uses a Lua script so concurrent reserves cannot both pass the cap check.
 */
const RESERVE_LUA = `
local key = KEYS[1]
local add = tonumber(ARGV[1])
local cap = tonumber(ARGV[2])
local ttl = tonumber(ARGV[3])
local current = tonumber(redis.call('GET', key) or '0')
if current + add > cap then
  return {-1, current}
end
local newUsed = redis.call('INCRBY', key, add)
redis.call('EXPIRE', key, ttl)
return {newUsed, current}
`;

const RELEASE_LUA = `
local key = KEYS[1]
local amount = tonumber(ARGV[1])
local current = tonumber(redis.call('GET', key) or '0')
local next = current - amount
if next < 0 then next = 0 end
redis.call('SET', key, next)
local ttl = redis.call('TTL', key)
if ttl < 0 then
  redis.call('EXPIRE', key, tonumber(ARGV[2]))
end
return next
`;

const RECONCILE_LUA = `
local key = KEYS[1]
local delta = tonumber(ARGV[1])
local ttl = tonumber(ARGV[2])
local current = tonumber(redis.call('GET', key) or '0')
local next = current + delta
if next < 0 then next = 0 end
redis.call('SET', key, next)
redis.call('EXPIRE', key, ttl)
return next
`;

export async function reserveQuota(userId: string, estimatedTokens: number): Promise<void> {
	if (env.LLM_KILL_SWITCH) {
		throw new ServiceError('LLM_DISABLED', 'AI features are temporarily unavailable.');
	}
	if (estimatedTokens <= 0) {
		throw new ServiceError('LLM_INVALID_RESERVE', 'Reservation must be positive.');
	}

	const key = dailyKey(userId);
	const result = (await redis.eval(
		RESERVE_LUA,
		[key],
		[estimatedTokens, env.LLM_DAILY_TOKEN_CAP, secondsUntilUtcMidnight()]
	)) as [number, number];

	if (result[0] === -1) {
		throw new LlmQuotaExceededError();
	}
}

/** Release a reservation when the provider was never called. Never drives usage below zero. */
export async function releaseQuota(userId: string, reservedTokens: number): Promise<void> {
	if (reservedTokens <= 0) return;
	await redis.eval(
		RELEASE_LUA,
		[dailyKey(userId)],
		[reservedTokens, secondsUntilUtcMidnight()]
	);
}

/**
 * Adjust reservation to actual billed usage.
 * If actual > reserved, usage may exceed the daily cap — accounting stays truthful; future reserves fail.
 */
export async function reconcileQuota(
	userId: string,
	reservedTokens: number,
	actualTokens: number
): Promise<void> {
	const safeActual = Math.max(0, actualTokens);
	const delta = safeActual - reservedTokens;
	if (delta === 0) return;
	await redis.eval(RECONCILE_LUA, [dailyKey(userId)], [delta, secondsUntilUtcMidnight()]);
}

export async function getUsageToday(userId: string): Promise<number> {
	return Math.max(0, Number((await redis.get(dailyKey(userId))) ?? 0));
}
