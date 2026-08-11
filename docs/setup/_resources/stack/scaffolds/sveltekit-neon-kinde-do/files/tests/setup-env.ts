process.env.DATABASE_URL = 'postgresql://user:pass@localhost:5432/test?sslmode=require';
process.env.KINDE_CLIENT_ID = 'test-client';
process.env.KINDE_ISSUER_URL = 'https://test.kinde.com';
// Recommended local mode: PKCE without client secret
delete process.env.KINDE_CLIENT_SECRET;
process.env.KINDE_REDIRECT_URL = 'http://localhost:5173/api/auth/kinde_callback';
process.env.KINDE_POST_LOGOUT_REDIRECT_URL = 'http://localhost:5173';
process.env.KINDE_POST_LOGIN_REDIRECT_URL = 'http://localhost:5173';
process.env.KINDE_AUTH_WITH_PKCE = 'true';
process.env.NODE_ENV = 'test';
process.env.UPSTASH_REDIS_REST_URL = 'https://example.upstash.io';
process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';
process.env.IP_HASH_SECRET = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
process.env.LLM_DAILY_TOKEN_CAP = '100000';
process.env.LLM_REQUEST_MAX_TOKENS = '4096';
process.env.LLM_MAX_MESSAGE_CHARS = '32000';
process.env.LLM_MAX_OUTPUT_CHARS = '100000';
