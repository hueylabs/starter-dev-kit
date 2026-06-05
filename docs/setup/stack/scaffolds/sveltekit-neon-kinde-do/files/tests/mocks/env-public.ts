/** Vitest shim for `$env/static/public` */
export const PUBLIC_KINDE_CLIENT_ID = process.env.PUBLIC_KINDE_CLIENT_ID ?? 'test-client';
export const PUBLIC_KINDE_ISSUER_URL =
	process.env.PUBLIC_KINDE_ISSUER_URL ?? 'https://test.kinde.com';
