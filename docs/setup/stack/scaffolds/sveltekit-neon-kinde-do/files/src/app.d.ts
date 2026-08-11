import type { AppUser } from '$lib/server/auth';

declare global {
	namespace App {
		interface Locals {
			user: AppUser | null;
			isAuthenticated: boolean;
			/** Opaque correlation ID — logs, Sentry, X-Request-Id header */
			requestId?: string;
		}
	}
}

export {};
