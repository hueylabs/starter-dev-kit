# Profile: react-vite-clerk-vercel

**Slug:** `react-vite-clerk-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc)

## When to use

**Vite + React SPA** with React Router (client), Clerk auth, **Vercel serverless API** (`/api/*`) for mutations and Neon access, Upstash rate limits, pnpm.

Good for dashboards and apps that are mostly client-rendered with a thin secure API layer.

---

## STACK.md

```yaml
profile: react-vite-clerk-vercel

framework: React (Vite SPA)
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
  serverEntry: api/_middleware.ts
  authHelper: api/lib/auth.ts
  envModule: api/lib/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: route-scaffolder
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

Brief `stack_profile: react-vite-clerk-vercel`.

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create vite@latest . --template react-ts
sfw pnpm add react-router-dom @clerk/clerk-react
sfw pnpm add -D @vercel/node   # if using Vercel /api routes
mkdir -p api/lib src/lib
```

1. **Client:** `ClerkProvider` + `useAuth()` for UI gates only — not for authorization decisions
2. **API:** Vercel functions under `api/` — verify Clerk session with `@clerk/backend` on every mutation — G-AUTH-001
3. **No secrets in Vite bundle** — only `VITE_CLERK_PUBLISHABLE_KEY` — G-SEC-001
4. Drizzle in `api/lib/db.ts` — never import into `src/` client code
5. CORS / Origin checks if SPA and API share domain on Vercel

Generate `stacks/react-vite-clerk-vercel.mdc` during stack-definition (split client `globs: ["src/**"]` vs `api/**` in profile notes).

---

## Env vars

| Var | Scope |
|-----|--------|
| `VITE_CLERK_PUBLISHABLE_KEY` | Public |
| `CLERK_SECRET_KEY` | API / server only |
| `DATABASE_URL` | API only — never `VITE_*` |

---

## Security notes

- **Never** authorize from client `useAuth()` alone — API must re-verify — G-AUTH-001
- Auth agent: [**Clerk Auth Specialist**](../../../../.cursor/agents/clerk-auth.md)
- Bearer/session verification on every `api/*` route — G-AUTHZ-001
- Rate limit public `api/*` POST routes — G-RL-001

---

## Scaling

Universal: [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) · Playbook: [`docs/operations/scaling.md`](../../../operations/scaling.md)

| Concern | Implementation |
|---------|----------------|
| **DB pooling** | Neon `-pooler` in API-only `DATABASE_URL`; never in Vite client |
| **Horizontal scale** | Vercel scales each `api/*` function independently |
| **Stateless tier** | Upstash in `api/_middleware.ts` or per-route — G-SCALE-001 |
| **CDN** | Vercel static hosting for SPA `dist/`; long-cache hashed assets |
| **API cache** | Redis cache-aside in `api/lib/` for hot read endpoints only |
| **Async work** | QStash from API handlers — return 202 for long jobs |
| **Stage 3 reads** | Neon read replica connection in `api/lib/db.ts` for GET routes |
| **Load testing** | k6 targeting `api/*` on staging — G-SCALE-003 |
