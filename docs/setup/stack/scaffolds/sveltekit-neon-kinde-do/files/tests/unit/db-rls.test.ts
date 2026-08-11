import { describe, it, expect, beforeEach } from 'vitest';

describe('withRlsContext', () => {
	beforeEach(() => {
		// env module is cached; tests share setup-env NODE_ENV=test
	});

	it('throws — neon-http cannot do session-GUC RLS', async () => {
		const { withRlsContext } = await import('$lib/server/db');
		await expect(withRlsContext('user-1', async () => 'ok')).rejects.toThrow(
			/neon-http/
		);
	});
});
