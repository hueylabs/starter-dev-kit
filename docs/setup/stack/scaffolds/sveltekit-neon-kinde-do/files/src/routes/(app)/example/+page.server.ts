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
export const load: PageServerLoad = async ({ locals }) => {
	const user = await requireAuth(locals);
	return { user };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		const log = requestLogger({ locals });
		assertSameOrigin(request);

		const user = await requireAuth(locals);

		const { success, reset } = await apiLimiter.limit(`user:${user.id}`);
		if (!success) {
			log.warn('Rate limit hit on example create action', { userId: user.id });
			return fail(429, {
				error: 'Too many requests. Please wait before trying again.',
				retryAfter: Math.ceil((reset - Date.now()) / 1000),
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
