# Profile: nextjs-neon-supabase-vercel

**Slug:** `nextjs-neon-supabase-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

Next.js App Router, **Supabase** Auth + Postgres (with RLS), Vercel hosting, pnpm. Good when you want auth and DB from one vendor and native RLS.

---

## STACK.md

```yaml
profile: nextjs-neon-supabase-vercel

framework: Next.js
runtime: Node.js
language: TypeScript
auth: Supabase Auth
database: Supabase Postgres
hosting: Vercel
packageManager: pnpm
observability: Sentry

rateLimit:
  store: Upstash Redis
  config: docs/setup/artifacts/rate-limits.yaml

paths:
  serverEntry: src/middleware.ts
  authHelper: src/lib/server/supabase/server.ts
  envModule: src/lib/server/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create next-app@latest . --typescript --eslint --app --src-dir
sfw pnpm add @supabase/supabase-js @supabase/ssr
```

1. Supabase project → URL + anon key + service role (server only)
2. `@supabase/ssr` cookie helpers in `middleware.ts` and server client
3. Enable **RLS** on all multi-user tables — **Row Level Security** agent + threat models
4. Upstash for public endpoint rate limits (Supabase edge rate limits are not a full substitute for G-RL-001 at scale)

Generate `stacks/nextjs-neon-supabase-vercel.mdc` during stack-definition.

---

## Env vars

| Var | Scope |
|-----|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only — never client |
| Upstash vars | Server only |

---

## Security notes

- Prefer RLS + server `auth.getUser()` — do not trust client session alone — G-AUTH-001
- Service role bypasses RLS — use only in admin jobs, never in user request path — G-AUTHZ-001
- Document data residency in brief §10 if EU users — Supabase region choice
