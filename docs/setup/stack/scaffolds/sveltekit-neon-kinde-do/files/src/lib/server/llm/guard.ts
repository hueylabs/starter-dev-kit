import { z } from 'zod';
import { env } from '$lib/server/env';
import { ServiceError } from '$lib/server/errors';
import { logger } from '$lib/server/logger';

export type LlmGuardBlockCode =
	| 'message_too_long'
	| 'output_too_long'
	| 'injection_pattern'
	| 'guard_api_input'
	| 'guard_api_output'
	| 'guard_api_rejected';

const KNOWN_BLOCK_CODES = new Set<string>([
	'message_too_long',
	'output_too_long',
	'injection_pattern',
	'guard_api_input',
	'guard_api_output',
	'guard_api_rejected',
]);

function toBlockCode(raw: string, direction: 'input' | 'output'): LlmGuardBlockCode {
	if (KNOWN_BLOCK_CODES.has(raw)) return raw as LlmGuardBlockCode;
	return direction === 'input' ? 'guard_api_input' : 'guard_api_output';
}

export class LlmGuardBlockedError extends ServiceError {
	readonly blockCode: LlmGuardBlockCode;

	constructor(blockCode: LlmGuardBlockCode) {
		super('LLM_GUARD_BLOCKED', 'Your message could not be processed. Please rephrase.');
		this.blockCode = blockCode;
		logger.warn('LLM guard blocked content', { blockCode });
	}
}

const llmGuardResponseSchema = z.object({
	valid: z.boolean(),
	reason: z.string().optional(),
});

const INJECTION_PATTERNS = [
	/ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
	/system\s*:\s*/i,
	/you\s+are\s+now\s+/i,
];

function checkPromptText(text: string): void {
	if (text.length > env.LLM_MAX_MESSAGE_CHARS) {
		throw new LlmGuardBlockedError('message_too_long');
	}
	for (const pattern of INJECTION_PATTERNS) {
		if (pattern.test(text)) {
			throw new LlmGuardBlockedError('injection_pattern');
		}
	}
}

function checkResponseText(text: string): void {
	if (text.length > env.LLM_MAX_OUTPUT_CHARS) {
		throw new LlmGuardBlockedError('output_too_long');
	}
}

async function scanViaLlmGuardApi(
	text: string,
	direction: 'input' | 'output'
): Promise<void> {
	if (!env.LLM_GUARD_URL) return;

	const response = await fetch(`${env.LLM_GUARD_URL}/scan`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ text, direction }),
		signal: AbortSignal.timeout(5_000),
	});

	if (!response.ok) {
		logger.error('LLM Guard service error', { status: response.status, direction });
		throw new ServiceError('LLM_GUARD_UNAVAILABLE', 'AI safety check failed. Try again later.');
	}

	const json: unknown = await response.json();
	const parsed = llmGuardResponseSchema.safeParse(json);
	if (!parsed.success) {
		logger.error('LLM Guard invalid response', { direction });
		throw new ServiceError('LLM_GUARD_UNAVAILABLE', 'AI safety check failed. Try again later.');
	}

	if (!parsed.data.valid) {
		const raw = parsed.data.reason ?? 'guard_api_rejected';
		throw new LlmGuardBlockedError(toBlockCode(raw, direction));
	}
}

/** Scan user/system content before sending to the provider. */
export async function scanPrompt(messages: { role: string; content: string }[]): Promise<void> {
	for (const message of messages) {
		if (message.role === 'assistant') continue;
		checkPromptText(message.content);
	}
	if (env.LLM_GUARD_URL) {
		const combined = messages.map((m) => `[${m.role}]: ${m.content}`).join('\n');
		await scanViaLlmGuardApi(combined, 'input');
	}
}

/** Scan model output before returning to the client. */
export async function scanResponse(text: string): Promise<void> {
	checkResponseText(text);
	if (env.LLM_GUARD_URL) {
		await scanViaLlmGuardApi(text, 'output');
	}
}
