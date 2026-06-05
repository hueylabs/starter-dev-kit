import { z } from 'zod';
import { env as privateEnv } from '$env/dynamic/private';
import {
  PUBLIC_KINDE_CLIENT_ID,
  PUBLIC_KINDE_ISSUER_URL,
} from '$env/static/public';

const privateSchema = z.object({
  DATABASE_URL: z.string().url(),
  /** Optional — service role for RLS bypass (migrations/admin only). See row-level-security agent. */
  DATABASE_SERVICE_URL: z.string().url().optional(),
  KINDE_CLIENT_SECRET: z.string().min(1),
  KINDE_REDIRECT_URL: z.string().url(),
  KINDE_POST_LOGOUT_REDIRECT_URL: z.string().url(),
  NODE_ENV: z.enum(['development', 'staging', 'production', 'test']),
  SENTRY_DSN: z.string().url().optional(),
  /** Git SHA or deploy ID for Sentry release — set in CI */
  APP_RELEASE: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
  /** HMAC key for pseudonymising IPs in logs and rate-limit identifiers */
  IP_HASH_SECRET: z.string().min(32),
  /** LLM providers — configure at least one for AI features */
  OPENAI_API_KEY: z.string().min(1).optional(),
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  /** Optional sidecar exposing POST /scan { text, direction } → { valid, reason? } */
  LLM_GUARD_URL: z.string().url().optional(),
  LLM_DAILY_TOKEN_CAP: z.coerce.number().int().positive().default(100_000),
  LLM_REQUEST_MAX_TOKENS: z.coerce.number().int().positive().default(4_096),
  LLM_MAX_MESSAGE_CHARS: z.coerce.number().int().positive().default(32_000),
  LLM_MAX_OUTPUT_CHARS: z.coerce.number().int().positive().default(100_000),
  LLM_KILL_SWITCH: z
    .string()
    .optional()
    .transform((v) => v === 'true' || v === '1'),
});

const publicSchema = z.object({
  PUBLIC_KINDE_CLIENT_ID: z.string().min(1),
  PUBLIC_KINDE_ISSUER_URL: z.string().url(),
});

const parsed = privateSchema.parse(privateEnv);

export const env = {
  ...parsed,
  LLM_KILL_SWITCH: parsed.LLM_KILL_SWITCH ?? false,
  ...publicSchema.parse({
    PUBLIC_KINDE_CLIENT_ID,
    PUBLIC_KINDE_ISSUER_URL,
  }),
};
