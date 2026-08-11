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
  config: docs/setup/_artifacts/rate-limits.yaml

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
- Auth agent: [**Supabase Auth Specialist**](../../../../.cursor/agents/supabase-auth.md)

---

## Scaling

Universal: [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) · Playbook: [`docs/operations/scaling.md`](../../../operations/scaling.md)

| Concern | Implementation |
|---------|----------------|
| **DB pooling** | Supabase **Supavisor** transaction mode for Edge Functions / serverless API routes |
| **Horizontal scale** | Vercel static SPA + scaled Edge Functions for mutations |
| **Stateless tier** | Upstash on Edge/API for public forms — G-SCALE-001; RLS via anon client |
| **CDN** | Vercel for SPA assets; Supabase Storage CDN for user files |
| **RLS at scale** | Index `auth.uid()` policy columns; paginate all list queries |
| **Async work** | Supabase Edge Functions or QStash for exports and webhooks |
| **Read scaling** | Supabase read replicas (Pro plan) for analytics-heavy Edge routes |
| **Load testing** | k6 on Edge/API routes — G-SCALE-003 |
