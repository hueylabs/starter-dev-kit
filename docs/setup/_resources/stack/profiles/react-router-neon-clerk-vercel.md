# Profile: react-router-neon-clerk-vercel

**Slug:** `react-router-neon-clerk-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

**React Router 7** (framework mode) — full-stack React with SSR, loaders/actions, Clerk auth, Neon + Drizzle, Vercel, Upstash rate limits, pnpm.

Best when you want React (not Next.js) with file-based routes and server rendering.

---

## STACK.md

```yaml
profile: react-router-neon-clerk-vercel

framework: React Router 7
runtime: Node.js
language: TypeScript
auth: Clerk
database: Neon Postgres (Drizzle ORM)
hosting: Vercel
packageManager: pnpm
observability: Sentry

rateLimit:
  store: Upstash Redis
  config: docs/setup/_artifacts/rate-limits.yaml

paths:
  serverEntry: app/entry.server.tsx
  authHelper: app/lib/auth.server.ts
  envModule: app/lib/env.server.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

Brief `stack_profile: react-router-neon-clerk-vercel`.

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create react-router@latest . --template node
sfw pnpm add @clerk/react-router drizzle-orm @neondatabase/serverless
sfw pnpm add -D drizzle-kit
```

1. Wrap root with `ClerkProvider` per [Clerk React Router docs](https://clerk.com/docs/quickstarts/react-router)
2. Loaders/actions — call `getAuth()` server-side; never trust client-only session — G-AUTH-001
3. Drizzle client in `app/lib/db.server.ts` — server-only imports
4. Rate limits on actions and resource routes — **Rate Limiter** agent + `rate-limits.yaml`
5. Security headers — React Router server entry or Vercel config — G-HEADERS-001

Generate `stacks/react-router-neon-clerk-vercel.mdc` during stack-definition.

---

## Env vars

| Var | Scope |
|-----|--------|
| `VITE_CLERK_PUBLISHABLE_KEY` | Public (Vite client) |
| `CLERK_SECRET_KEY` | Server only |
| `DATABASE_URL` | Server only |
| Upstash vars | Server only |

Validate with Zod in `env.server.ts` — fail fast at startup.

---

## Security notes

- Auth in **loaders and actions**, not only in components — G-AUTH-001
- Auth agent: [**Clerk Auth Specialist**](../../../../.cursor/agents/clerk-auth.md)
- CSRF on cookie-authenticated POST actions — validate Origin — G-CSRF-001
- Parameterised DB access only — G-DB-001

---

## Scaling

Universal: [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) · Playbook: [`docs/operations/scaling.md`](../../../operations/scaling.md)

| Concern | Implementation |
|---------|----------------|
| **DB pooling** | Neon `-pooler` in `DATABASE_URL`; pool in `app/lib/db.server.ts` |
| **Horizontal scale** | Vercel auto-scale React Router server handlers; Fluid Compute |
| **Stateless tier** | Upstash in loaders/actions middleware — G-SCALE-001 |
| **CDN** | Vercel Edge for static build assets |
| **Loader caching** | `Cache-Control` headers from loaders; avoid caching personalised loader data |
| **Async work** | QStash for actions that enqueue side effects |
| **Stage 3 reads** | Neon read replica for read-only loaders |
| **Load testing** | k6 on staging — G-SCALE-003 |
