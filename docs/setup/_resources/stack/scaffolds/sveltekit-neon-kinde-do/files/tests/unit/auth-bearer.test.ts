import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import type { JSONWebKeySet } from 'jose';

const KID = 'test-key-1';
const ISSUER = 'https://test.kinde.com';

const jwksHolder: { jwks: JSONWebKeySet | null } = { jwks: null };

vi.mock('jose', async () => {
	const actual = await vi.importActual<typeof import('jose')>('jose');
	return {
		...actual,
		// Swap the network-fetching remote JWKS for a local one built from test keys —
		// keeps jwtVerify's real signature/issuer/expiry logic under test.
		createRemoteJWKSet: vi.fn(() => actual.createLocalJWKSet(jwksHolder.jwks as JSONWebKeySet)),
	};
});

async function setUpKeys(): Promise<{
	privateKey: Awaited<ReturnType<typeof generateKeyPair>>['privateKey'];
}> {
	const { privateKey, publicKey } = await generateKeyPair('RS256', { extractable: true });
	const jwk = await exportJWK(publicKey);
	jwk.kid = KID;
	jwk.alg = 'RS256';
	jwk.use = 'sig';
	jwksHolder.jwks = { keys: [jwk] };
	return { privateKey };
}

describe('verifyKindeAccessToken', () => {
	beforeEach(() => {
		vi.resetModules();
		jwksHolder.jwks = null;
	});

	it('returns the user id for a valid token', async () => {
		const { privateKey } = await setUpKeys();
		const { verifyKindeAccessToken, resetJwksCacheForTests } = await import(
			'$lib/server/auth-bearer'
		);
		resetJwksCacheForTests();

		const token = await new SignJWT({
			email: 'user@example.com',
			given_name: 'Test',
			family_name: 'User',
		})
			.setProtectedHeader({ alg: 'RS256', kid: KID })
			.setIssuer(ISSUER)
			.setSubject('kinde-user-1')
			.setIssuedAt()
			.setExpirationTime('1h')
			.sign(privateKey);

		const user = await verifyKindeAccessToken(token);
		expect(user.id).toBe('kinde-user-1');
		expect(user.email).toBe('user@example.com');
	});

	it('throws for an expired token', async () => {
		const { privateKey } = await setUpKeys();
		const { verifyKindeAccessToken, resetJwksCacheForTests } = await import(
			'$lib/server/auth-bearer'
		);
		resetJwksCacheForTests();

		const token = await new SignJWT({})
			.setProtectedHeader({ alg: 'RS256', kid: KID })
			.setIssuer(ISSUER)
			.setSubject('kinde-user-1')
			.setIssuedAt(Math.floor(Date.now() / 1000) - 7200)
			.setExpirationTime(Math.floor(Date.now() / 1000) - 3600)
			.sign(privateKey);

		await expect(verifyKindeAccessToken(token)).rejects.toThrow();
	});

	it('throws for a token from the wrong issuer', async () => {
		const { privateKey } = await setUpKeys();
		const { verifyKindeAccessToken, resetJwksCacheForTests } = await import(
			'$lib/server/auth-bearer'
		);
		resetJwksCacheForTests();

		const token = await new SignJWT({})
			.setProtectedHeader({ alg: 'RS256', kid: KID })
			.setIssuer('https://attacker.example.com')
			.setSubject('kinde-user-1')
			.setIssuedAt()
			.setExpirationTime('1h')
			.sign(privateKey);

		await expect(verifyKindeAccessToken(token)).rejects.toThrow();
	});

	it('throws for a token signed by a key not in the JWKS', async () => {
		await setUpKeys();
		const { privateKey: otherKey } = await generateKeyPair('RS256', { extractable: true });
		const { verifyKindeAccessToken, resetJwksCacheForTests } = await import(
			'$lib/server/auth-bearer'
		);
		resetJwksCacheForTests();

		const token = await new SignJWT({})
			.setProtectedHeader({ alg: 'RS256', kid: KID })
			.setIssuer(ISSUER)
			.setSubject('kinde-user-1')
			.setIssuedAt()
			.setExpirationTime('1h')
			.sign(otherKey);

		await expect(verifyKindeAccessToken(token)).rejects.toThrow();
	});
});
