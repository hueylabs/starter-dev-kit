import { redirect, error } from '@sveltejs/kit';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-sveltekit';
import type { KindeUser } from '@kinde-oss/kinde-auth-sveltekit';

export async function requireAuth(locals: App.Locals): Promise<KindeUser> {
	if (locals.user) return locals.user;

	const { isAuthenticated, getUser } = getKindeServerSession();
	if (!(await isAuthenticated())) redirect(302, '/login');
	const user = await getUser();
	if (!user) error(401, 'Unauthorized');
	return user;
}

export async function requireAdmin(locals: App.Locals): Promise<KindeUser> {
	const user = await requireAuth(locals);
	const { getClaim } = getKindeServerSession();
	const roles = await getClaim('roles');
	const isAdmin = roles?.value?.some((r: { key: string }) => r.key === 'admin');
	if (!isAdmin) error(403, 'Forbidden');
	return user;
}

/** `/api/v1/*` and `+server.ts` — cookie session (same-origin) or Bearer (external clients). */
export async function requireApiAuth(
	request: Request,
	locals?: App.Locals
): Promise<KindeUser> {
	const authHeader = request.headers.get('authorization');
	if (authHeader?.startsWith('Bearer ')) {
		error(501, 'Configure Bearer token validation for external API clients');
	}

	if (locals?.user) return locals.user;

	const { isAuthenticated, getUser } = getKindeServerSession();
	if (!(await isAuthenticated())) error(401, 'Unauthorized');
	const user = await getUser();
	if (!user) error(401, 'Unauthorized');
	return user;
}

export async function getOptionalUser(locals: App.Locals): Promise<KindeUser | null> {
	if (locals.user) return locals.user;

	const { isAuthenticated, getUser } = getKindeServerSession();
	if (!(await isAuthenticated())) return null;
	return (await getUser()) ?? null;
}
