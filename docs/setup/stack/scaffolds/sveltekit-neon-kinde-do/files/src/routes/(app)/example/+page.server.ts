import { fail } from '@sveltejs/kit';
import { requireAuth } from '$lib/server/auth';
import { apiLimiter } from '$lib/server/ratelimit';
import { requestLogger } from '$lib/server/observability';
import { assertSameOrigin } from '$lib/server/origin';
import { createExampleSchema } from '$lib/schemas/example';
import type { Actions, PageServerLoad } from './$types';

/**
 * Golden-path reference route: auth, Origin check, rate limit, Zod validation.
 * Copy patterns into feature routes; remove this route when no longer needed.
 */
export const load: PageServerLoad = async ({ locals, request }) => {
	const user = await requireAuth(locals, request);
	return { user };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		const log = requestLogger({ locals });
		assertSameOrigin(request);

		const user = await requireAuth(locals, request);

		const { success, reset } = await apiLimiter.limit(`user:${user.id}`);
		if (!success) {
			const retryAfter = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
			log.warn('Rate limit hit on example create action', { userId: user.id });
			// Form actions: use fail() for enhance UX. Retry-After headers apply on JSON API 429s
			// (chat/hooks); form posts expose retryAfter in the action data instead.
			return fail(429, {
				error: 'Too many requests',
				retryAfter,
			});
		}

		const data = Object.fromEntries(await request.formData());
		const result = createExampleSchema.safeParse(data);
		if (!result.success) {
			return fail(400, {
				errors: result.error.flatten().fieldErrors,
				values: data,
			});
		}

		log.info('Example item validated', { userId: user.id, action: 'example.create' });

		return { success: true };
	},
};
