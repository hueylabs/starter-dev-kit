# Profile: sveltekit-neon-kinde-do

**Slug:** `sveltekit-neon-kinde-do`  
**Bundled rule:** [`.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc`](../../../../.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc)

## When to use

SvelteKit 2, Kinde auth, Neon Postgres + Drizzle, Upstash rate limits, DigitalOcean App Platform, pnpm + Socket `sfw`.

**Bootstrap:** `pnpm bootstrap` after kickoff writes `STACK.md` with this profile (full pack in `docs/setup/stack/scaffolds/sveltekit-neon-kinde-do/`).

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
  config: docs/setup/artifacts/rate-limits.yaml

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

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create svelte@latest .   # skeleton project, TypeScript, ESLint
corepack enable
npm install -g sfw
sfw pnpm install
```

Security baseline ships in the scaffold pack — see [`snippets/sveltekit-neon-kinde-do.md`](../snippets/sveltekit-neon-kinde-do.md). Use **Route Scaffolder** + **Kinde Auth Specialist** agents per P0.

Merge from kit repo as needed:

- `.env.example` → `.env` (placeholders)
- Scaffold `.gitignore` → app `.gitignore` (if not present)
- Kit `scripts/ci/` → app `scripts/ci/` (optional PR hints; bootstrap copies when missing)

Run `pnpm approve-builds` after lockfile changes. See [socket-firewall.md](../../guides/socket-firewall.md).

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
