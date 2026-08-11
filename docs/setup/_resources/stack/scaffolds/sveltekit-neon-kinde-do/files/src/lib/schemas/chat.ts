import { z } from 'zod';
import { ALLOWED_MODEL_IDS } from '$lib/llm-models';

/** Client may only send user turns — system prompt is injected server-side. */
const userMessageSchema = z.object({
	role: z.literal('user'),
	content: z.string().min(1).max(32_000),
});

export const chatRequestSchema = z.object({
	model: z.enum(ALLOWED_MODEL_IDS),
	messages: z.array(userMessageSchema).min(1).max(50),
	maxTokens: z.coerce.number().int().positive().max(16_384).optional(),
	/** When true, response is buffered SSE (safety-scanned before any token is emitted). */
	stream: z.boolean().optional().default(false),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatUserMessage = z.infer<typeof userMessageSchema>;
