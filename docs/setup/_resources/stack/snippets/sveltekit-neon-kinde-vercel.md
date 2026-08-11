# Snippets: sveltekit-neon-kinde-vercel

Lean SvelteKit + Kinde + Vercel. For full reference implementations see `sveltekit-neon-kinde-do` scaffold (`docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/`).

| Concern | Pattern |
|---------|---------|
| Auth | Kinde SvelteKit SDK in `hooks.server.ts` |
| Env | `src/lib/server/env.ts` (Zod) — stub in scaffold |
| Headers | `hooks.server.ts` CSP/HSTS per stack `.mdc` |
| Rate limits | Upstash in `hooks.server.ts` or dedicated module |
| Health | `src/routes/health/+server.ts` |

Stack rule: `.cursor/rules/stacks/sveltekit-neon-kinde-vercel.mdc` (generate at kickoff if custom).
