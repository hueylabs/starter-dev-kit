import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockIncrby, mockExpire, mockGet } = vi.hoisted(() => ({
	mockIncrby: vi.fn(),
	mockExpire: vi.fn(),
	mockGet: vi.fn(),
}));

vi.mock('@upstash/redis', () => ({
	Redis: class MockRedis {
		incrby = mockIncrby;
		expire = mockExpire;
		get = mockGet;
	},
}));

describe('LLM quotas', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.resetModules();
		mockIncrby.mockReset();
		mockExpire.mockReset();
		mockGet.mockReset();
	});

	it('reserveQuota rolls back when cap exceeded', async () => {
		mockIncrby.mockResolvedValueOnce(150_000);
		const { reserveQuota, LlmQuotaExceededError } = await import('$lib/server/llm/quotas');
		await expect(reserveQuota('user-1', 4096)).rejects.toThrow(LlmQuotaExceededError);
		expect(mockIncrby).toHaveBeenCalledTimes(2);
		expect(mockIncrby).toHaveBeenLastCalledWith(expect.stringContaining('user-1'), -4096);
	});

	it('reserveQuota succeeds when under cap', async () => {
		mockIncrby.mockResolvedValueOnce(1000);
		const { reserveQuota } = await import('$lib/server/llm/quotas');
		await expect(reserveQuota('user-1', 100)).resolves.toBeUndefined();
		expect(mockExpire).toHaveBeenCalled();
	});

	it('reconcileQuota adjusts by delta from reservation', async () => {
		mockIncrby.mockResolvedValueOnce(50);
		const { reconcileQuota } = await import('$lib/server/llm/quotas');
		await reconcileQuota('user-1', 4096, 500);
		expect(mockIncrby).toHaveBeenCalledWith(expect.stringContaining('user-1'), 500 - 4096);
	});
});
