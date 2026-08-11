export type LlmProvider = 'openai' | 'anthropic';

export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
	role: ChatRole;
	content: string;
}

export interface TokenUsage {
	inputTokens: number;
	outputTokens: number;
}

export interface ChatResult {
	text: string;
	usage: TokenUsage;
	provider: LlmProvider;
	model: string;
}

export interface ChatStreamChunk {
	type: 'token';
	text: string;
}

export interface ChatStreamDone {
	type: 'done';
	usage: TokenUsage;
	provider: LlmProvider;
	model: string;
}

export type ChatStreamEvent = ChatStreamChunk | ChatStreamDone;

export interface RunChatOptions {
	userId: string;
	messages: ChatMessage[];
	model: string;
	maxTokens: number;
	stream: boolean;
	signal?: AbortSignal;
}
