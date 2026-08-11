import { json, isHttpError } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { requireApiAuth } from '$lib/server/auth';
import { requestLogger, serializeError } from '$lib/server/observability';
import { assertSameOrigin } from '$lib/server/origin';
import { chatRequestSchema } from '$lib/schemas/chat';
import { runChat, runChatBuffered } from '$lib/server/llm/chat';
import { createSseStream } from '$lib/server/llm/sse';
import { toProviderMessages } from '$lib/server/llm/messages';
import { resolveModel } from '$lib/server/llm/models';
import { ServiceError } from '$lib/server/errors';
import { LlmQuotaExceededError } from '$lib/server/llm/quotas';
import { LlmGuardBlockedError } from '$lib/server/llm/guard';

const PUBLIC_SERVICE_ERROR_CODES = new Set([
	'LLM_QUOTA_EXCEEDED',
	'LLM_GUARD_BLOCKED',
	'LLM_DISABLED',
	'VALIDATION_ERROR',
]);

function mapLlmError(err: unknown, locals: App.Locals): Response {
	const log = requestLogger({ locals });
	if (err instanceof LlmQuotaExceededError) {
		return json(
			{ error: { code: 'LLM_QUOTA_EXCEEDED', message: 'Daily usage limit reached.' } },
			{
				status: 429,
				headers: { 'Retry-After': '3600' },
			}
		);
	}
	if (err instanceof LlmGuardBlockedError) {
		return json(
			{ error: { code: 'LLM_GUARD_BLOCKED', message: 'Your message could not be processed.' } },
			{ status: 400 }
		);
	}
	if (err instanceof ServiceError) {
		if (err.code === 'LLM_DISABLED') {
			return json(
				{ error: { code: 'LLM_DISABLED', message: 'AI features are temporarily unavailable.' } },
				{ status: 503 }
			);
		}
		const publicCode = PUBLIC_SERVICE_ERROR_CODES.has(err.code) ? err.code : 'REQUEST_FAILED';
		log.warn('Chat service error', {
			code: err.code,
			cause: err.cause ? serializeError(err.cause) : undefined,
		});
		return json(
			{ error: { code: publicCode, message: 'Something went wrong.' } },
			{ status: publicCode === 'VALIDATION_ERROR' ? 400 : 502 }
		);
	}
	log.error('Unhandled chat error', { error: serializeError(err) });
	return json(
		{ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } },
		{ status: 500 }
	);
}

async function authenticate(request: Request, locals: App.Locals) {
	try {
		return await requireApiAuth(request, locals);
	} catch (err) {
		if (isHttpError(err) && err.status === 401) {
			return json(
				{ error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } },
				{ status: 401 }
			);
		}
		throw err;
	}
}

function hasBearerAuthorization(request: Request): boolean {
	const header = request.headers.get('authorization');
	return typeof header === 'string' && header.startsWith('Bearer ');
}

export const POST: RequestHandler = async ({ request, locals }) => {
	// Cookie-session CSRF only — Bearer clients are not browser same-origin form posts.
	if (!hasBearerAuthorization(request)) {
		try {
			assertSameOrigin(request);
		} catch (err) {
			if (isHttpError(err) && err.status === 403) {
				return json({ error: { code: 'FORBIDDEN', message: 'Forbidden' } }, { status: 403 });
			}
			throw err;
		}
	}

	const authResult = await authenticate(request, locals);
	if (authResult instanceof Response) return authResult;
	const user = authResult;

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json(
			{ error: { code: 'VALIDATION_ERROR', message: 'Invalid JSON body' } },
			{ status: 400 }
		);
	}

	const parsed = chatRequestSchema.safeParse(body);
	if (!parsed.success) {
		return json(
			{
				error: {
					code: 'VALIDATION_ERROR',
					message: 'Invalid input',
					fields: parsed.error.flatten().fieldErrors,
				},
			},
			{ status: 400 }
		);
	}

	const { model, messages: userMessages, stream } = parsed.data;
	const providerMessages = toProviderMessages(userMessages);
	const { defaultMaxTokens } = resolveModel(model);
	const maxTokens = parsed.data.maxTokens ?? defaultMaxTokens;

	const runOptions = {
		userId: user.id,
		messages: providerMessages,
		model,
		maxTokens,
		stream: stream ?? false,
		signal: request.signal,
	};

	try {
		if (stream) {
			const abort = new AbortController();
			const onAbort = () => abort.abort();
			request.signal.addEventListener('abort', onAbort, { once: true });
			const events = runChatBuffered({
				...runOptions,
				stream: true,
				signal: abort.signal,
			});
			const streamBody = createSseStream(events, abort.signal, () => abort.abort());
			return new Response(streamBody, {
				headers: {
					'Content-Type': 'text/event-stream',
					'Cache-Control': 'no-cache',
					Connection: 'keep-alive',
				},
			});
		}

		const result = await runChat({ ...runOptions, stream: false });
		return json({
			data: {
				message: result.text,
				usage: result.usage,
				provider: result.provider,
				model: result.model,
			},
		});
	} catch (err) {
		return mapLlmError(err, locals);
	}
};
