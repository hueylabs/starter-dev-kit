import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';
import { env } from '$lib/server/env';
import type { AppUser } from '$lib/server/auth';

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;

function getJwks() {
	if (!jwks) {
		const url = new URL('/.well-known/jwks.json', env.KINDE_ISSUER_URL);
		jwks = createRemoteJWKSet(url);
	}
	return jwks;
}

function claimString(payload: JWTPayload, key: string): string | null {
	const value = payload[key];
	return typeof value === 'string' ? value : null;
}

/**
 * Verify a Kinde access token against the issuer JWKS.
 * Validates signature, issuer, expiry, and audience when `KINDE_AUDIENCE` is set
 * (required in staging/production via `env.ts`).
 */
export async function verifyKindeAccessToken(token: string): Promise<AppUser> {
	const deployed = env.NODE_ENV === 'staging' || env.NODE_ENV === 'production';
	if (deployed && !env.KINDE_AUDIENCE) {
		throw new Error(
			'KINDE_AUDIENCE must be set in staging/production before verifying Bearer tokens'
		);
	}

	const verifyOpts: {
		issuer: string;
		audience?: string;
	} = {
		issuer: env.KINDE_ISSUER_URL.replace(/\/$/, ''),
	};
	if (env.KINDE_AUDIENCE) {
		verifyOpts.audience = env.KINDE_AUDIENCE;
	}

	const { payload } = await jwtVerify(token, getJwks(), verifyOpts);
	const sub = payload.sub;
	if (!sub) {
		throw new Error('Token missing sub');
	}

	return {
		id: sub,
		email: claimString(payload, 'email'),
		given_name: claimString(payload, 'given_name'),
		family_name: claimString(payload, 'family_name'),
		picture: claimString(payload, 'picture'),
	};
}

/** Test helper — reset cached JWKS between tests. */
export function resetJwksCacheForTests(): void {
	jwks = null;
}
