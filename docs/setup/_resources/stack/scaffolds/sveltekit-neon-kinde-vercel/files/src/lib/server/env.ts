/**
 * Env validation stub — replace with profile-specific public/private prefixes.
 * See docs/setup/_resources/stack/snippets/<profile>.md and security-core.mdc §5.
 */
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production', 'test']),
  DATABASE_URL: z.string().url().optional(),
});

export const env = schema.parse(process.env);
