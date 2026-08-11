# Profile: sveltekit-neon-kinde-do

**Slug:** `sveltekit-neon-kinde-do`  
**Bundled rule:** [`.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc`](../../../../.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc)

## When to use

SvelteKit 2, Kinde auth, Neon Postgres + Drizzle, Upstash rate limits, DigitalOcean App Platform, pnpm + Socket `sfw`.

**Bootstrap:** `pnpm bootstrap` after kickoff writes `STACK.md` with this profile (full pack in `docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/`).

---

## STACK.md

```yaml
profile: sveltekit-neon-kinde-do

framework: SvelteKit
runtime: Node.js
language: TypeScript
auth: Kinde
database: Neon Postgres (Drizzle ORM)
hosting: DigitalOcean App Platform
packageManager: pnpm
observability: Sentry

rateLimit:
  store: Upstash Redis
  config: docs/setup/_artifacts/rate-limits.yaml

paths:
  serverEntry: src/hooks.server.ts
  authHelper: src/lib/server/auth.ts
  envModule: src/lib/server/env.ts
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: kinde-auth
  infra: infra-do
  conditional:
    - row-level-security
```

Brief `stack_profile: sveltekit-neon-kinde-do`.

---

## App bootstrap (full)

This profile ships a **full** security baseline pack (`maturity: full` in the scaffold manifest) —
routes, auth, rate limits, tests, and CI wiring included. After kickoff writes `STACK.md`:

```bash
pnpm bootstrap
# or: pnpm buildproject
```

Then copy `.env.example` → `.env`, fill secrets, and run `pnpm install` in the app root.

Use **Route Scaffolder** + **Kinde Auth Specialist** agents per P0 feature.

---

## Env vars (minimum)

From kit `.env.example` — Kinde, `DATABASE_URL`, Upstash, optional Sentry, LLM keys if P0 includes AI.

---

## Vendors (parallel)

| Service | Purpose |
|---------|---------|
| Kinde | Auth |
| Neon | Postgres |
| Upstash | Rate limits |
| DigitalOcean | Hosting |
| Sentry | Errors (optional) |

Runbook: [project-kickoff §6](../../guides/project-kickoff.md#6-third-party-services).

---

## Agents

| Step | Agent |
|------|--------|
| Auth | Kinde Auth Specialist |
| Infra | DigitalOcean Infrastructure |
| Multi-tenant DB | Row Level Security |
| Scaling / capacity | Scaling Architect |

---

## Scaling

Universal: [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) · Playbook: [`docs/operations/scaling.md`](../../../operations/scaling.md)

| Concern | Implementation |
|---------|----------------|
| **DB pooling** | Neon `-pooler` hostname in `DATABASE_URL`; one Drizzle pool per process |
| **Horizontal scale** | DO App Platform `instance_count`; autoscaling or documented CPU/latency triggers |
| **Stateless tier** | Upstash for rate limits + app cache; no in-memory shared state — G-SCALE-001 |
| **CDN / uploads** | DigitalOcean Spaces + CDN — off app origin |
| **Async work** | QStash or pg-boss via **Background Jobs** agent |
| **Stage 3 reads** | Neon read replica; writes to primary only |
| **Load testing** | k6 on staging before launch and stage transitions — G-SCALE-003 |

Bundled rule: `stacks/sveltekit-neon-kinde-do.mdc` §16.
