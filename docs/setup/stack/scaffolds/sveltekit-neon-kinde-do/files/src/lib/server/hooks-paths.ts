/** Path helpers for hooks.server.ts — tested in hooks-paths.test.ts */

export function isKindeCallbackPath(path: string): boolean {
	return path.includes('kinde_callback');
}

export function isAuthLogoutPath(path: string): boolean {
	return path === '/api/auth/logout' || path.endsWith('/api/auth/logout');
}

/** Log 4xx on API routes except 404 (security-core.mdc §12 — client errors with context). */
export function shouldLogApiClientError(path: string, status: number): boolean {
	return path.startsWith('/api/') && status >= 400 && status < 500 && status !== 404;
}
