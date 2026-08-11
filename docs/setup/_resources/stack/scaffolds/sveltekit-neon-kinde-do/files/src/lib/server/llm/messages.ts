import type { ChatMessage } from './types';
import type { ChatUserMessage } from '$lib/schemas/chat';

/** Server-owned system prompt — never accept system/assistant turns from the client. */
export const DEFAULT_SYSTEM_PROMPT =
	'You are a helpful assistant. Follow the user instructions, stay factual, and refuse harmful requests.';

/** Build provider messages with a trusted system prompt prepended. */
export function toProviderMessages(userMessages: ChatUserMessage[]): ChatMessage[] {
	return [{ role: 'system', content: DEFAULT_SYSTEM_PROMPT }, ...userMessages];
}
