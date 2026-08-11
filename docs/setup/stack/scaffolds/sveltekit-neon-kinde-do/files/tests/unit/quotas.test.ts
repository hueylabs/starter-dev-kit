import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockEval, mockGet } = vi.hoisted(() => ({
	mockEval: vi.fn(),
	mockGet: vi.fn(),
}));

vi.mock('@upstash/redis', () => ({
	Redis: class MockRedis {
		eval = mockEval;
		get = mockGet;
	},
}));

/** `noUncheckedIndexedAccess` makes `mock.calls[n]` possibly `undefined` — this narrows it. */
function getEvalCall(index = 0): [string, string[], unknown[]] {
	const call = mockEval.mock.calls[index];
	if (!call) throw new Error(`expected mockEval to have a call at index ${index}`);
	return call as [string, string[], unknown[]];
}

describe('LLM quotas', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.resetModules();
		mockEval.mockReset();
		mockGet.mockReset();
	});

	it('reserveQuota rejects when the atomic Lua reserve reports the cap would be exceeded', async () => {
		mockEval.mockResolvedValueOnce([-1, 150_000]);
		const { reserveQuota, LlmQuotaExceededError } = await import('$lib/server/llm/quotas');
		await expect(reserveQuota('user-1', 4096)).rejects.toThrow(LlmQuotaExceededError);
		expect(mockEval).toHaveBeenCalledTimes(1);
		const [script, keys, args] = getEvalCall();
		expect(script).toContain('INCRBY');
		expect(keys).toEqual([expect.stringContaining('user-1')]);
		expect(args[0]).toBe(4096);
	});

	it('reserveQuota succeeds when the atomic Lua reserve is under cap', async () => {
		mockEval.mockResolvedValueOnce([1100, 1000]);
		const { reserveQuota } = await import('$lib/server/llm/quotas');
		await expect(reserveQuota('user-1', 100)).resolves.toBeUndefined();
		expect(mockEval).toHaveBeenCalledTimes(1);
	});

	it('reserveQuota never races via read-then-write — cap check and increment happen in one eval call', async () => {
		mockEval.mockResolvedValueOnce([500, 400]);
		const { reserveQuota } = await import('$lib/server/llm/quotas');
		await reserveQuota('user-1', 100);
		// A single round trip proves the check-and-increment is atomic server-side (Lua),
		// not a GET followed by a separate INCRBY from the client.
		expect(mockGet).not.toHaveBeenCalled();
		expect(mockEval).toHaveBeenCalledTimes(1);
	});

	it('releaseQuota releases reserved tokens via the atomic Lua release script', async () => {
		mockEval.mockResolvedValueOnce(0);
		const { releaseQuota } = await import('$lib/server/llm/quotas');
		await releaseQuota('user-1', 4096);
		expect(mockEval).toHaveBeenCalledTimes(1);
		const [script, keys, args] = getEvalCall();
		expect(script).toContain('SET');
		expect(keys).toEqual([expect.stringContaining('user-1')]);
		expect(args[0]).toBe(4096);
	});

	it('releaseQuota is a no-op for non-positive amounts', async () => {
		const { releaseQuota } = await import('$lib/server/llm/quotas');
		await releaseQuota('user-1', 0);
		expect(mockEval).not.toHaveBeenCalled();
	});

	it('reconcileQuota adjusts usage by the delta between reserved and actual via eval', async () => {
		mockEval.mockResolvedValueOnce(500);
		const { reconcileQuota } = await import('$lib/server/llm/quotas');
		await reconcileQuota('user-1', 4096, 500);
		expect(mockEval).toHaveBeenCalledTimes(1);
		const [, keys, args] = getEvalCall();
		expect(keys).toEqual([expect.stringContaining('user-1')]);
		expect(args[0]).toBe(500 - 4096);
	});

	it('reconcileQuota is a no-op when actual usage matches the reservation exactly', async () => {
		const { reconcileQuota } = await import('$lib/server/llm/quotas');
		await reconcileQuota('user-1', 100, 100);
		expect(mockEval).not.toHaveBeenCalled();
	});

	it('reconcileQuota never drives usage below zero even when actual usage is negative', async () => {
		mockEval.mockResolvedValueOnce(0);
		const { reconcileQuota } = await import('$lib/server/llm/quotas');
		await reconcileQuota('user-1', 100, -50);
		const [, , args] = getEvalCall();
		expect(args[0]).toBe(0 - 100);
	});

	it('getUsageToday returns 0 when no usage is recorded', async () => {
		mockGet.mockResolvedValueOnce(null);
		const { getUsageToday } = await import('$lib/server/llm/quotas');
		await expect(getUsageToday('user-1')).resolves.toBe(0);
	});

	it('getUsageToday returns the stored usage value', async () => {
		mockGet.mockResolvedValueOnce('4096');
		const { getUsageToday } = await import('$lib/server/llm/quotas');
		await expect(getUsageToday('user-1')).resolves.toBe(4096);
	});
});
