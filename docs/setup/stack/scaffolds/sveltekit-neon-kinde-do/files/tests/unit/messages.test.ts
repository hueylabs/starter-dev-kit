import { describe, it, expect } from 'vitest';
import { toProviderMessages, DEFAULT_SYSTEM_PROMPT } from '$lib/server/llm/messages';

describe('toProviderMessages', () => {
	it('prepends a server-owned system prompt', () => {
		const messages = toProviderMessages([{ role: 'user', content: 'Hello' }]);
		expect(messages[0]).toEqual({ role: 'system', content: DEFAULT_SYSTEM_PROMPT });
		expect(messages[1]).toEqual({ role: 'user', content: 'Hello' });
	});

	it('preserves multiple user turns', () => {
		const messages = toProviderMessages([
			{ role: 'user', content: 'First' },
			{ role: 'user', content: 'Second' },
		]);
		expect(messages).toHaveLength(3);
		expect(messages.filter((m) => m.role === 'user')).toHaveLength(2);
	});
});
