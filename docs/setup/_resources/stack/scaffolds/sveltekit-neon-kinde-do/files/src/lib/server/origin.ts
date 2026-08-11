import { error } from '@sveltejs/kit';

/**
 * CSRF defence-in-depth for cookie-authenticated mutations (stacks/sveltekit-neon-kinde-do.mdc §8).
 * When the browser sends `Origin`, it must match the request host.
 * When `Origin` is absent (common for same-origin SvelteKit form posts), the request is allowed —
 * rely on SvelteKit form CSRF and typed confirmation for high-risk actions.
 */
export function assertSameOrigin(request: Request): void {
	const origin = request.headers.get('origin');
	if (!origin) return;

	const url = new URL(request.url);
	const expected = `${url.protocol}//${url.host}`;
	if (origin !== expected) {
		error(403, 'Forbidden');
	}
}
