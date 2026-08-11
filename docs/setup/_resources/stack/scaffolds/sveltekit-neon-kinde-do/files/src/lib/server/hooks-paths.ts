/** Path helpers for hooks.server.ts — tested in hooks-paths.test.ts */

/** Exact Kinde OAuth callback — do not use substring matching (rate-limit bypass). */
export function isKindeCallbackPath(path: string): boolean {
	return path === '/api/auth/kinde_callback' || path.endsWith('/api/auth/kinde_callback');
}

export function isAuthLogoutPath(path: string): boolean {
	return path === '/api/auth/logout' || path.endsWith('/api/auth/logout');
}

/** Log 4xx on API routes except 404 (security-core.mdc §12 — client errors with context). */
export function shouldLogApiClientError(path: string, status: number): boolean {
	return path.startsWith('/api/') && status >= 400 && status < 500 && status !== 404;
}

/** Auth routes are rate-limited except the Kinde OAuth callback (Kinde/provider round-trip, not a login attempt). */
export function shouldApplyAuthRateLimit(path: string): boolean {
	return path.startsWith('/api/auth/') && !isKindeCallbackPath(path);
}

/** Global API rate limit applies to all /api/* except auth routes, the Kinde callback, and SvelteKit internals. */
export function shouldApplyGlobalApiRateLimit(path: string): boolean {
	const isApiRoute = path.startsWith('/api/');
	const isAuthRoute = path.startsWith('/api/auth/');
	const isSvelteKitInternal = path.startsWith('/_app/');
	return isApiRoute && !isAuthRoute && !isKindeCallbackPath(path) && !isSvelteKitInternal;
}
