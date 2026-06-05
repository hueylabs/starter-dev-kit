# Profile: nextjs-neon-clerk-vercel

**Slug:** `nextjs-neon-clerk-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

Next.js 15+ App Router, Clerk auth, Neon Postgres + Drizzle, Vercel hosting, Upstash rate limits, pnpm.

---

## STACK.md

```yaml
profile: nextjs-neon-clerk-vercel

framework: Next.js
runtime: Node.js
language: TypeScript
auth: Clerk
database: Neon Postgres (Drizzle ORM)
hosting: Vercel
packageManager: pnpm
observability: Sentry

rateLimit:
  store: Upstash Redis
  config: docs/setup/artifacts/rate-limits.yaml

paths:
  serverEntry: src/middleware.ts
  authHelper: src/lib/server/auth.ts
  envModule: src/lib/server/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

Use **Route Scaffolder** for Clerk middleware + server session patterns until a dedicated Clerk agent exists.

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create next-app@latest . --typescript --eslint --app --src-dir
sfw pnpm add @clerk/nextjs drizzle-orm @neondatabase/serverless
sfw pnpm add -D drizzle-kit
```

1. Clerk dashboard → API keys → `.env.local` (`NEXT_PUBLIC_CLERK_*`, `CLERK_SECRET_KEY`)
2. `middleware.ts` — `clerkMiddleware()` per Clerk docs
3. Server actions / route handlers — `auth()` from `@clerk/nextjs/server`
4. Drizzle + Neon — server-only `src/lib/server/db/`
5. Rate limits — Upstash in middleware or per-route (see **Rate Limiter** agent + `rate-limits.yaml`)

Generate `stacks/nextjs-neon-clerk-vercel.mdc` during stack-definition (never put secrets in `NEXT_PUBLIC_*` except Clerk publishable key).

---

## Env vars

| Var | Scope |
|-----|--------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Public |
| `CLERK_SECRET_KEY` | Server only |
| `DATABASE_URL` | Server only |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server only |

---

## Security notes

- Clerk session verified server-side in Server Components, actions, and route handlers — G-AUTH-001
- No SQL string interpolation — Drizzle only — G-DB-001
- CSRF: Next.js Server Actions + Origin checks on cookie mutations — G-CSRF-001
