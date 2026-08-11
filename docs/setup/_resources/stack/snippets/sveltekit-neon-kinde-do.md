# Snippets: sveltekit-neon-kinde-do

Canonical implementations ship in the scaffold pack: `docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/`.

| Concern | Scaffold path |
|---------|----------------|
| Server entry | `src/hooks.server.ts` |
| Auth | `src/lib/server/auth.ts` |
| Env (Zod) | `src/lib/server/env.ts` |
| Rate limits | `src/lib/server/ratelimit.ts` |
| Origin check | `src/lib/server/origin.ts` |
| Logger | `src/lib/server/logger.ts` |
| Health | `src/routes/health/+server.ts` |
| Dev preflight | `scripts/dev-preflight.mjs` |

Stack rule: `.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc`

Agents: **Kinde Auth Specialist**, **Route Scaffolder**, **Rate Limiter**. Copy patterns from scaffold files — do not duplicate in rules.
