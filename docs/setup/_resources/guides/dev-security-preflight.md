# Dev security preflight

> **Who this is for:** Developers running the app locally (`pnpm dev`).  
> **What:** Automatic checks before the dev server starts — static route audit, security tests, HTTP smoke on auth boundaries.  
> **When:** **Every daily dev session** — not a substitute for staging pentest or pre-launch tri-audit.  
> **Why:** Catches missing auth on routes and dangerous patterns early, when fixes are cheap.

> **Reference profile:** `sveltekit-neon-kinde-do` (Vite plugin, `security-static-audit.mjs`). Adapt scripts per [`docs/setup/_artifacts/STACK.md`](../../_artifacts/STACK.md).

**New project context:** [docs/setup/README.md](../../README.md) · [Project kick-off §7](project-kickoff.md#7-local-development-verification).

## What runs

| Phase | When | Checks |
|-------|------|--------|
| **Pre-start** | Before Vite boots | Static route audit (`security-static-audit.mjs`), Vitest `tests/security/` |
| **On listen** | Dev server ready | `GET /health`, security headers on `/`, `POST /api/v1/chat` → 401 |

Pre-start covers pentest **recon** (dangerous patterns, missing auth on APIs/actions, env Zod). On-listen covers **dynamic smoke** (auth boundary, headers).

## Setup (consumer app)

1. Bootstrap sveltekit profile (includes `scripts/*`) or copy from `docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/scripts/`.
2. Merge `package.json.example` scripts (`dev`, `dev:skip-preflight`).
3. Rename `vite.config.example.ts` → `vite.config.ts` (or add `securityPreflightPlugin()` to your existing config).
4. Ensure `src/routes/health/+server.ts` exists (shipped in sveltekit scaffold).

```bash
pnpm dev   # preflight + vite + dynamic smoke
```

## Skip switches

| Variable | Effect |
|----------|--------|
| `SKIP_DEV_PREFLIGHT=1` | Skip all dev security checks (pre-start and dynamic) |
| `DEV_PREFLIGHT_SKIP_DYNAMIC=1` | Skip HTTP smoke only; keep static audit + Vitest |
| `CI=true` | Skipped automatically in CI (use `.github/workflows/ci.yml` instead) |

```bash
SKIP_DEV_PREFLIGHT=1 pnpm dev
```

## What this does **not** do

- Full **Penetration Tester** exploit pass (business logic, IDOR chains, SSRF PoCs on staging)
- **OWASP ZAP** baseline (runs in CI on `main` against staging)
- **pnpm audit** / Socket (CI supply-chain job)
- Rate-limit bypass or load testing

Run those at PR/merge/release per `security-core.mdc` §14 and `release-checklist.mdc`.

## Extending

- Add cases to `tests/security/preflight.test.ts` for new modules.
- Tighten `scripts/security-static-audit.mjs` when you add routes (webhooks, uploads, admin).
- When Drizzle is added, extend `/health` with `SELECT 1` (see **DigitalOcean Infrastructure** agent).
