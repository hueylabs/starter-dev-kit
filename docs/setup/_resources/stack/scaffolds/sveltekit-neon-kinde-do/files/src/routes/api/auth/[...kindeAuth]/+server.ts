import { handleAuth } from '@kinde-oss/kinde-auth-sveltekit';
import type { RequestEvent } from '@sveltejs/kit';

/** Kinde auth endpoints: login, register, logout, kinde_callback, health. */
export function GET(requestEvents: RequestEvent) {
	return handleAuth(requestEvents);
}
