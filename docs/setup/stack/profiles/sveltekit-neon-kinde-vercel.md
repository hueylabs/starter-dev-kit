# Profile: sveltekit-neon-kinde-vercel

**Slug:** `sveltekit-neon-kinde-vercel`  
**Bundled rule:** Generate from [`_profile-template.mdc`](../../../../.cursor/rules/stacks/_profile-template.mdc) (no bundled file yet)

## When to use

Same as `sveltekit-neon-kinde-do` but hosted on **Vercel** (adapter-vercel, Vercel env, optional Vercel KV or Upstash for rate limits).

---

## STACK.md

```yaml
profile: sveltekit-neon-kinde-vercel

framework: SvelteKit
runtime: Node.js
language: TypeScript
auth: Kinde
database: Neon Postgres (Drizzle ORM)
hosting: Vercel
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
  infra: cicd-pipeline
  conditional:
    - row-level-security
```

---

## App bootstrap (lean)

```bash
cd "$APP"
pnpm create svelte@latest .
pnpm add -D @sveltejs/adapter-vercel
# Set adapter in svelte.config — Vercel docs
sfw pnpm install
```

Copy security patterns from `_snippets.mdc` / Kinde SvelteKit docs. Stack-definition skill should generate `stacks/sveltekit-neon-kinde-vercel.mdc` from `_profile-template.mdc` (§1 Kinde, §6 headers in `hooks.server.ts`, §9 Upstash).

---

## Env vars

Kinde, `DATABASE_URL`, Upstash (or Vercel KV if you accept that trade-off in threat model), `SENTRY_DSN`, Vercel system env at runtime.

---

## Profile `.mdc` generation

During kickoff stack-definition phase:

1. Copy `_profile-template.mdc` → `.cursor/rules/stacks/sveltekit-neon-kinde-vercel.mdc`
2. Set `globs: ["src/**", "**/+page.server.ts", "**/+server.ts", "**/hooks.server.ts"]`
3. Fill Kinde, Drizzle/Neon, Vercel deployment notes per `security-core.mdc` §1–9
