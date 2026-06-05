# Profile: react-vite-supabase-vercel

**Slug:** `react-vite-supabase-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

**Vite + React SPA**, Supabase Auth + Postgres (RLS), hosted on Vercel (static + optional edge functions), Upstash for abuse-prone public endpoints, pnpm.

---

## STACK.md

```yaml
profile: react-vite-supabase-vercel

framework: React (Vite SPA)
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
  serverEntry: null
  authHelper: src/lib/supabase/client.ts
  envModule: src/lib/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

Brief `stack_profile: react-vite-supabase-vercel`.

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create vite@latest . --template react-ts
sfw pnpm add @supabase/supabase-js react-router-dom
```

1. Supabase client with anon key in `src/lib/supabase/client.ts`
2. **RLS on every user table** — **Row Level Security** agent; threat model per P0 — G-AUTHZ-001
3. Sensitive writes via Edge Functions or RPC only if RLS cannot express the rule — document in threat model
4. `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` only — service role **never** in client — G-SEC-001
5. Upstash rate limits on Edge Functions or separate `api/` routes for public forms

Generate `stacks/react-vite-supabase-vercel.mdc` during stack-definition.

---

## Env vars

| Var | Scope |
|-----|--------|
| `VITE_SUPABASE_URL` | Public |
| `VITE_SUPABASE_ANON_KEY` | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Server/Edge only — never Vite client |

---

## Security notes

- RLS is defence-in-depth, not a substitute for app-level checks on complex mutations
- Session refresh handled by Supabase client; still validate user id server-side on Edge paths — G-AUTH-001
