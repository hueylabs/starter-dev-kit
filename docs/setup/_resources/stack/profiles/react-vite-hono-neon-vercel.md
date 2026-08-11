# Profile: react-vite-hono-neon-vercel

**Slug:** `react-vite-hono-neon-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

**Vite + React SPA** frontend with **Hono** API on Vercel Edge/Node, **Neon** + Drizzle, auth via Clerk or JWT (choose in kickoff), Upstash rate limits, pnpm.

Popular “SPA + typed API” split — good when you want OpenAPI-friendly handlers without Next.js.

---

## STACK.md

```yaml
profile: react-vite-hono-neon-vercel

framework: React (Vite SPA) + Hono API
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
  serverEntry: api/index.ts
  authHelper: api/lib/auth.ts
  envModule: api/lib/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

Replace `auth: Clerk` with `JWT` / `session` in kickoff if you defer Clerk — update threat model accordingly.

Brief `stack_profile: react-vite-hono-neon-vercel`.

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create vite@latest . --template react-ts
sfw pnpm add hono @hono/node-server @clerk/backend drizzle-orm @neondatabase/serverless
sfw pnpm add -D drizzle-kit
mkdir -p api/lib api/routes
```

1. Mount Hono at `api/index.ts` — Vercel catch-all or `vercel.json` rewrite to `/api/*`
2. Middleware: Clerk `getAuth`, rate limit, request ID, security headers — G-HEADERS-001
3. Zod validate every route body — **Input Validation Enforcer**
4. Drizzle in `api/lib/db.ts` — server-only
5. Vite `src/` calls `/api/*` with credentials; CORS locked to app origin in production

Generate `stacks/react-vite-hono-neon-vercel.mdc` during stack-definition.

---

## Env vars

| Var | Scope |
|-----|--------|
| `VITE_CLERK_PUBLISHABLE_KEY` | Public |
| `CLERK_SECRET_KEY` | API only |
| `DATABASE_URL` | API only |

---

## Security notes

- Hono routes are your trust boundary — auth + validation on every mutation — G-VAL-001
- Edge vs Node runtime: confirm Drizzle/Neon driver matches Vercel runtime choice in threat model

---

## Scaling

Universal: [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) · Playbook: [`docs/operations/scaling.md`](../../../operations/scaling.md)

| Concern | Implementation |
|---------|----------------|
| **DB pooling** | Neon `-pooler` required for serverless Hono; Node runtime preferred for Drizzle at scale |
| **Horizontal scale** | Single Vercel catch-all `api/index.ts` scales as one function — monitor concurrency |
| **Stateless tier** | Upstash middleware in Hono stack — G-SCALE-001 |
| **CDN** | Vercel static for SPA; API responses use `Cache-Control` only when safe |
| **Async work** | QStash from Hono routes; idempotency keys on POST |
| **Edge caveat** | Edge runtime limits DB drivers — document pooler + runtime in threat model |
| **Stage 3 reads** | Neon read replica; read-only Hono routes use replica client |
| **Load testing** | k6 on `/api/*` staging — G-SCALE-003 |
