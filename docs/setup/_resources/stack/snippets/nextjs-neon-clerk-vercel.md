# Snippets: nextjs-neon-clerk-vercel

| Concern | Pattern |
|---------|---------|
| Auth | `middleware.ts` with `clerkMiddleware()` |
| Env | `src/lib/server/env.ts` (Zod) — stub in scaffold |
| DB | Drizzle + Neon in `src/lib/server/db.ts` |
| Health | `src/app/api/health/route.ts` |

Stack rule: `.cursor/rules/stacks/nextjs-neon-clerk-vercel.mdc`

Agents: **Route Scaffolder**, **Input Validation Enforcer**, **Row Level Security** (if multi-tenant), **Clerk Auth Specialist**.
