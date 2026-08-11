import { describe, it, expect, vi, beforeEach } from 'vitest';
import { runChat } from '$lib/server/llm/chat';

const mockCompleteChat = vi.fn();
const mockStreamChat = vi.fn();
const mockScanPrompt = vi.fn();
const mockScanResponse = vi.fn();
const mockReserveQuota = vi.fn();
const mockReconcileQuota = vi.fn();
const mockReleaseQuota = vi.fn();
const mockResolveModel = vi.fn();
const mockTotalReservation = vi.fn();

vi.mock('$lib/server/llm/client', () => ({
	completeChat: (...args: unknown[]) => mockCompleteChat(...args),
	streamChat: (...args: unknown[]) => mockStreamChat(...args),
}));

vi.mock('$lib/server/llm/guard', () => ({
	scanPrompt: (...args: unknown[]) => mockScanPrompt(...args),
	scanResponse: (...args: unknown[]) => mockScanResponse(...args),
}));

vi.mock('$lib/server/llm/quotas', () => ({
	reserveQuota: (...args: unknown[]) => mockReserveQuota(...args),
	reconcileQuota: (...args: unknown[]) => mockReconcileQuota(...args),
	releaseQuota: (...args: unknown[]) => mockReleaseQuota(...args),
}));

vi.mock('$lib/server/llm/models', () => ({
	resolveModel: (...args: unknown[]) => mockResolveModel(...args),
}));

vi.mock('$lib/server/llm/estimate', () => ({
	totalReservation: (...args: unknown[]) => mockTotalReservation(...args),
}));

const BASE_OPTIONS = {
	userId: 'user-1',
	messages: [{ role: 'user' as const, content: 'Hi' }],
	model: 'gpt-4o-mini',
	maxTokens: 100,
	stream: false as const,
};

describe('runChat quota accounting', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockResolveModel.mockReturnValue({
			id: 'gpt-4o-mini',
			provider: 'openai',
			defaultMaxTokens: 4096,
		});
		mockTotalReservation.mockReturnValue(500);
		mockReserveQuota.mockResolvedValue(undefined);
		mockReconcileQuota.mockResolvedValue(undefined);
		mockReleaseQuota.mockResolvedValue(undefined);
		mockScanPrompt.mockResolvedValue(undefined);
		mockScanResponse.mockResolvedValue(undefined);
	});

	it('reconciles (not releases) usage when the provider was called but output scan rejects it', async () => {
		mockCompleteChat.mockResolvedValue({
			text: 'unsafe output',
			usage: { inputTokens: 10, outputTokens: 20 },
			provider: 'openai',
			model: 'gpt-4o-mini',
		});
		mockScanResponse.mockRejectedValue(new Error('output blocked'));

		await expect(runChat(BASE_OPTIONS)).rejects.toThrow('output blocked');

		expect(mockCompleteChat).toHaveBeenCalledTimes(1);
		expect(mockReconcileQuota).toHaveBeenCalledTimes(1);
		expect(mockReconcileQuota).toHaveBeenCalledWith('user-1', 500, 30);
		expect(mockReleaseQuota).not.toHaveBeenCalled();
	});

	it('releases the reservation when the prompt scan rejects before the provider is called', async () => {
		mockScanPrompt.mockRejectedValue(new Error('prompt blocked'));

		await expect(runChat(BASE_OPTIONS)).rejects.toThrow('prompt blocked');

		expect(mockCompleteChat).not.toHaveBeenCalled();
		expect(mockReleaseQuota).toHaveBeenCalledTimes(1);
		expect(mockReleaseQuota).toHaveBeenCalledWith('user-1', 500);
		expect(mockReconcileQuota).not.toHaveBeenCalled();
	});

	it('releases the reservation when the provider call itself fails', async () => {
		mockCompleteChat.mockRejectedValue(new Error('provider unavailable'));

		await expect(runChat(BASE_OPTIONS)).rejects.toThrow('provider unavailable');

		expect(mockReleaseQuota).toHaveBeenCalledTimes(1);
		expect(mockReleaseQuota).toHaveBeenCalledWith('user-1', 500);
		expect(mockReconcileQuota).not.toHaveBeenCalled();
	});

	it('reconciles and returns the result on a successful run', async () => {
		mockCompleteChat.mockResolvedValue({
			text: 'hello there',
			usage: { inputTokens: 10, outputTokens: 20 },
			provider: 'openai',
			model: 'gpt-4o-mini',
		});

		const result = await runChat(BASE_OPTIONS);

		expect(result.text).toBe('hello there');
		expect(mockReconcileQuota).toHaveBeenCalledWith('user-1', 500, 30);
		expect(mockReleaseQuota).not.toHaveBeenCalled();
	});
});
