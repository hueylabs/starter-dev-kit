import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockRequireApiAuth = vi.fn();
const mockRunChat = vi.fn();
const mockRunChatStream = vi.fn();

vi.mock('$lib/server/auth', () => ({
	requireApiAuth: (...args: unknown[]) => mockRequireApiAuth(...args),
}));

vi.mock('$lib/server/llm/chat', () => ({
	runChat: (...args: unknown[]) => mockRunChat(...args),
	runChatBuffered: (...args: unknown[]) => mockRunChatStream(...args),
}));

vi.mock('$lib/server/llm/sse', () => ({
	createSseStream: () => new ReadableStream(),
}));

describe('POST /api/v1/chat', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockRequireApiAuth.mockResolvedValue({ id: 'user-1' });
		mockRunChat.mockResolvedValue({
			text: 'Hi',
			usage: { inputTokens: 1, outputTokens: 2 },
			provider: 'openai',
			model: 'gpt-4o-mini',
		});
	});

	it('returns 401 JSON when unauthenticated', async () => {
		const { error } = await import('@sveltejs/kit');
		mockRequireApiAuth.mockImplementation(() => {
			throw error(401, 'Unauthorized');
		});

		const { POST } = await import('../../src/routes/api/v1/chat/+server');
		const response = await POST({
			request: new Request('http://localhost/api/v1/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					model: 'gpt-4o-mini',
					messages: [{ role: 'user', content: 'Hi' }],
				}),
			}),
			locals: { user: null, isAuthenticated: false },
		} as Parameters<typeof POST>[0]);

		expect(response.status).toBe(401);
		const body = await response.json();
		expect(body.error.code).toBe('UNAUTHORIZED');
	});

	it('returns 403 JSON for cross-origin cookie requests', async () => {
		const { POST } = await import('../../src/routes/api/v1/chat/+server');
		const response = await POST({
			request: new Request('http://localhost/api/v1/chat', {
				method: 'POST',
				headers: {
					Origin: 'http://evil.local',
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					model: 'gpt-4o-mini',
					messages: [{ role: 'user', content: 'Hi' }],
				}),
			}),
			locals: { user: { id: 'user-1' } as App.Locals['user'], isAuthenticated: true },
		} as Parameters<typeof POST>[0]);

		expect(response.status).toBe(403);
	});

	it('skips Origin check when Authorization Bearer is present', async () => {
		const { POST } = await import('../../src/routes/api/v1/chat/+server');
		const response = await POST({
			request: new Request('http://localhost/api/v1/chat', {
				method: 'POST',
				headers: {
					Origin: 'http://evil.local',
					Authorization: 'Bearer test-token',
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					model: 'gpt-4o-mini',
					messages: [{ role: 'user', content: 'Hi' }],
					stream: false,
				}),
			}),
			locals: { user: null, isAuthenticated: false },
		} as Parameters<typeof POST>[0]);

		expect(response.status).toBe(200);
		expect(mockRequireApiAuth).toHaveBeenCalled();
	});

	it('returns data envelope on success', async () => {
		const { POST } = await import('../../src/routes/api/v1/chat/+server');
		const response = await POST({
			request: new Request('http://localhost/api/v1/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					model: 'gpt-4o-mini',
					messages: [{ role: 'user', content: 'Hi' }],
					stream: false,
				}),
			}),
			locals: { user: { id: 'user-1' } as App.Locals['user'], isAuthenticated: true },
		} as Parameters<typeof POST>[0]);

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body.data.message).toBe('Hi');
		expect(mockRunChat).toHaveBeenCalled();
	});
});
