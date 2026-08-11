# Project kick-off

Full checklist for starting a new app with this kit. **Plain-language quick start:** [docs/setup/README.md](../../README.md).

**Recommended path:** pick a kickoff channel ([setup README](../../README.md)) → write artifacts under your **project root** → scaffold (`start-project` or `pnpm buildproject`) → GitHub security → BUILD features → ship.

1. **Kickoff** — Claude.ai, ChatGPT, Claude Code, or Cursor → files under `docs/setup/_artifacts/` ([§2](#2-project-brief--think)).
2. **Scaffold** — plugin `start-project` or `pnpm buildproject` ([§4](#4-app-bootstrap-after-kickoff)).
3. **BUILD** — AGENTS.md steps 2–11 per P0 ([§8](#8-cursor-agents-and-feature-workflow)).
4. **Ship** — GitHub, vendors (parallel), launch gates ([§5](#5-github-repository-security)–[§10](#10-before-first-user--public-launch)).

Use the [**Project Kickoff**](../../../.cursor/agents/project-kickoff.md) agent (Cursor) or [Claude Code](../../code/claude-code/) / [Claude.ai](../../claude/) if any step is unclear.

**Template version:** see [README](../../../README.md) and [CHANGELOG](../../../CHANGELOG.md).

---

## Table of contents

| § | Section |
|---|---------|
| [0](#0-how-to-use-this-guide) | How to use this guide |
| [1](#1-prerequisites) | Prerequisites |
| [2](#2-project-brief--think) | Kickoff (THINK + PLAN) |
| [3](#3-install-governance-kit) | Install governance kit |
| [4](#4-app-bootstrap-after-kickoff) | App bootstrap |
| [5](#5-github-repository-security) | GitHub security |
| [6](#6-third-party-services) | Third-party services |
| [7](#7-local-development-verification) | Local dev verification |
| [8](#8-cursor-agents-and-feature-workflow) | Agents & feature workflow |
| [9](#9-staging-deploy-and-ci-green) | Staging & CI |
| [10](#10-before-first-user--public-launch) | Pre-launch |
| [11](#11-quick-reference-and-maintenance) | Quick reference |

---

## 0. How to use this guide

**Project folder** = main app folder in Cursor. **Kickoff outputs** = saved under `docs/setup/_artifacts/` (see [README Step 4](../README.md#step-4-plan-your-app-kickoff)).

### Phases

| Phase | In plain English | What you produce | Typical effort |
|-------|------------------|------------------|----------------|
| **Kickoff** | Decide what to build | Brief, `STACK.md`, threat models, manifest in `docs/setup/_artifacts/` | 1–3 sessions |
| **Install** | Copy governance kit | `.cursor`, `docs`, `.github`, etc. | Hours |
| **PLAN** | Security per P0 | `threat-models/`, `rate-limits.yaml` | With kickoff |
| **Verify** | Check the app runs safely on your machine | Green checks (developer) | Hours |
| **Ship** | Ready for real users | Pre-launch checklist, staging review | Before launch |

### Done when

- Project brief exists (`draft` or `active`) and P0 scope is listed (or in progress).
- Governance kit installed ([§3](#3-install-governance-kit)); scaffold via `pnpm buildproject` when STACK + brief exist.
- `kickoff-manifest.yaml` → `build_ready` before implementing protected features (full kickoff MVE).
- GitHub security and vendor accounts per `docs/setup/_artifacts/STACK.md` (parallel, not blocking local scaffold).
- For each P0 feature: threat model filed before BUILD ([`project-kickoff.mdc`](../../../.cursor/rules/project-kickoff.mdc)).
- Before launch: [§10](#10-before-first-user--public-launch) gates passed.

### Related entry points

- [docs/setup/README.md](../../README.md) — greenfield quick start
- [code/cursor/cursor-kickoff.md](../../code/cursor/cursor-kickoff.md) — Cursor paste prompt
- [README](../../../README.md) — package overview, rule summaries, supply chain
- [AGENTS.md](../../../AGENTS.md) — step 0 brief, steps 1–11 before BUILD
- [`stack/scaffolds/README.md`](../_resources/stack/scaffolds/README.md) — profile bootstrap (`pnpm bootstrap`)

```mermaid
flowchart TD
  start[Start] --> kickoff[Cursor prompt or skills]
  kickoff --> draft[STACK + brief draft or active]
  draft --> buildproject[pnpm buildproject scaffold]
  buildproject --> mve[brief active + threat models + build_ready]
  mve --> build[AGENTS.md feature BUILD]
  kickoff --> parallel[GitHub + vendors parallel]
  parallel --> build
  build --> ship[Pre-Launch Tri-Audit or pentest-only]
```

**Order:** Kickoff can overlap vendor setup. **Scaffold** (`pnpm buildproject`) needs only `STACK.md` + brief `draft`\|`active`. **Feature BUILD** needs brief `active`, manifest `build_ready`, and per-P0 threat models (`check-kickoff-gate.py --mode build`).

---

## 1. Prerequisites

Complete before kickoff or in parallel. For kickoff alone, only **Everyone** items are required.

### Everyone

- [ ] **Cursor** — [Cursor docs](https://cursor.com/docs)
- [ ] **GitHub account** (or someone who can create the repo for you)
- [ ] A safe place for passwords (team password manager) — not in chat or email
- [ ] **Kickoff channel** — [setup README](../../README.md): Claude.ai, ChatGPT, or Code (IDE)
- [ ] **Claude Code** (optional) — [code/claude-code/](../../code/claude-code/) plugin; no kit clone required for interview
- [ ] **Claude.ai** (optional) — [claude/](../../claude/)
- [ ] **ChatGPT** (optional) — [chatgpt/](../../chatgpt/)

### Developer setup (when building app code)

- [ ] **Node.js 20+** — [nodejs.org](https://nodejs.org/)
- [ ] **pnpm** — [Installation](https://pnpm.io/installation) (`corepack enable`)
- [ ] **Git**
- [ ] **GitHub CLI** (optional) — [cli.github.com](https://cli.github.com/)
- [ ] **OSV-Scanner CLI** (optional) — [google.github.io/osv-scanner](https://google.github.io/osv-scanner/)
- [ ] **Socket Firewall (`sfw`)** — [socket-firewall.md](socket-firewall.md) (installs packages safely)

**Terminal (developer):**

```bash
npm install -g sfw
```

### Access

- [ ] Permission to create repos and set GitHub secrets (you or your admin)
- [ ] Vendors per `docs/setup/_artifacts/STACK.md` ([§6](#6-third-party-services)) — parallel with kickoff

---

## 2. Project brief — THINK

**What this is for:** Agree *what* you are building before app code. Rule: [`project-kickoff.mdc`](../../../.cursor/rules/project-kickoff.mdc). Guardrails: [`guardrails.md`](../_resources/source/guardrails.md).

### Steps

1. [ ] Choose **project root** (build folder) and open it (or will create via Claude Code).
2. [ ] Run kickoff — **one** of:
   - [Claude Code](../../code/claude-code/) `/starter-dev-kickoff:kickoff [dir]`, or
   - [Claude.ai](../../claude/), or
   - [ChatGPT](../../chatgpt/), or
   - Paste [`cursor-kickoff.md`](../../code/cursor/cursor-kickoff.md) in Cursor, or
   - [**Project Kickoff**](../../../.cursor/agents/project-kickoff.md) agent
3. [ ] Outputs written to `docs/setup/_artifacts/` under project root (see [setup README](../../README.md)) — no fill/move.
4. [ ] `project-brief.md` → `status: active` when [activation checklist](../../_artifacts/project-brief/_template.md#activation-checklist) complete.
5. [ ] `docs/setup/_artifacts/STACK.md` — `stack_profile` in brief matches `profile`.
6. [ ] `kickoff-manifest.yaml` → `status: build_ready` (include `project_root`).
7. [ ] Threat model per **P0** in `docs/setup/_artifacts/threat-models/<feature>.md`.
8. [ ] `docs/setup/_artifacts/plans/<project>-build-plan.md` after `build_ready`.

### Querying decisions

Use `@docs/setup/_artifacts/project-brief/project-brief.md` in Cursor or ask *“What is D-003?”* — agents answer from the **Decisions registry** first (`D-xxx`, `Q-xxx`, `A-xxx`).

> **Exit criteria:** `status: active`, P0 list, permissions matrix draft, no **Open questions** with `Blocks: yes` unless deferred with owner and target date, `stack_profile` matches `STACK.md`. See the agent file for full criteria.

---

## 3. Install governance kit

> **Skip this section** if you followed [README Steps 1–4](../README.md#step-4-plan-your-app-kickoff) and will run `pnpm buildproject` (Step 5) — that command copies the kit automatically. Use the manual copy below only when you cannot use `buildproject` (legacy workflow or partial install).

Copy into your **project folder** — see [README Step 5](../README.md#step-5-create-your-app-skeleton).

```bash
REPO="/path/to/starter-dev-kit"
APP="/path/to/your-project"

cp -r "$REPO/.cursor" "$APP/"
cp -r "$REPO/.github" "$APP/"
cp -r "$REPO/docs" "$APP/"
cp "$REPO/.env.example" "$APP/"
cp "$REPO/.gitleaks.toml" "$APP/"
cp "$REPO/SECURITY.md" "$APP/"
cp "$REPO/AGENTS.md" "$APP/"
```

Then complete [§2](#2-project-brief--think) kickoff.

---

## 4. App bootstrap (after kickoff)

Pick your stack from [`stack/profiles/`](../_resources/stack/profiles/README.md) and follow that doc’s **App bootstrap** section (framework CLI + `_snippets.mdc`). Then complete [README Step 5b](../README.md#step-5b-secure-your-github-repo) before BUILD.

- [ ] `docs/setup/_artifacts/STACK.md` `profile` matches profile doc slug
- [ ] `sfw pnpm install` + `pnpm approve-builds` when `package.json` exists — [socket-firewall.md](socket-firewall.md)
- [ ] Run `pnpm bootstrap` (or app-bootstrap skill) unless deferred with owner

Lean default: [`governance-only.md`](../_resources/stack/profiles/governance-only.md) for kit-only / pre-app kickoff.

---

## 5. GitHub repository security

**What this is for:** Turn on GitHub safety features (secret scanning, protected `main` branch). Prefer `pnpm setup:github-security` after the first push; website UI is the fallback. Ask your repo admin if you lack access.

Detailed checklist: [github-repo-security-setup.md](github-repo-security-setup.md).

```bash
gh auth login
pnpm setup:github-security
pnpm verify:github-security
```

### Repository settings

Enable in **Settings → Code security and analysis**:

- [ ] Dependabot alerts
- [ ] Dependabot security updates
- [ ] Secret scanning
- [ ] Secret scanning push protection

Docs: [GitHub code security](https://docs.github.com/en/code-security/getting-started/quickstart-for-securing-your-repository).

### Branch protection

- [ ] Protect `main`: require PR, require status checks (CI), no direct push

### Workflows (when `package.json` exists)

| Workflow | Purpose |
|----------|---------|
| [`.github/workflows/ci.yml`](../../../.github/workflows/ci.yml) | check, lint, audit, supply chain, test, build, a11y, staging headers, E2E/ZAP on `main` |
| [`.github/workflows/supply-chain-scheduled.yml`](../../../.github/workflows/supply-chain-scheduled.yml) | Weekly audit + OSV on `main` |
| [`.github/workflows/codeql.yml`](../../../.github/workflows/codeql.yml) | CodeQL (may need GHAS on private repos) |

### Required secrets (reference stack / CI)

| Secret | Purpose |
|--------|---------|
| `SOCKET_SECURITY_API_KEY` | Socket CLI on PRs/pushes to `main` |
| `TEST_DATABASE_URL` | CI / test Neon branch |
| `E2E_TEST_USER_EMAIL` | Playwright Kinde user |
| `E2E_TEST_USER_PASSWORD` | Playwright Kinde password |

### Optional secrets (CI placeholders when unset)

| Secret | Purpose |
|--------|---------|
| `KINDE_CLIENT_SECRET` | Build/check |
| `UPSTASH_REDIS_REST_URL` | Rate limits |
| `UPSTASH_REDIS_REST_TOKEN` | Rate limits |
| `IP_HASH_SECRET` | Log IP hashing (min 32 chars) |

### Required variables (non-secret)

| Variable | Purpose |
|----------|---------|
| `APP_DOMAIN` | Staging header check, E2E, ZAP (job skipped if empty) |
| `KINDE_CLIENT_ID` | Build/check (server-only — never `PUBLIC_` prefixed) |
| `KINDE_ISSUER_URL` | Build/check (server-only — never `PUBLIC_` prefixed) |

### Optional variables

| Variable | Purpose |
|----------|---------|
| `KINDE_REDIRECT_URL` | OAuth callback |
| `KINDE_POST_LOGOUT_REDIRECT_URL` | Post-logout |

### What CI does vs you

See [pr-security-gates.md](../../operations/pr-security-gates.md) — threat model and pentest remain manual gates; supply chain largely automated.

---

## 6. Third-party services

Per `docs/setup/_artifacts/STACK.md`. Example below for `sveltekit-neon-kinde-do` reference profile. **Parallel with kickoff** — not blocking local BUILD.

**What this is for:** Create accounts for login, database, hosting, etc. **Developer or technical lead.** Use separate staging and production; staging first.

### Kinde

| Step | Link |
|------|------|
| Create applications (staging + production) | [Kinde dashboard](https://app.kinde.com/) |
| SvelteKit SDK | [Kinde SvelteKit SDK](https://docs.kinde.com/developer-tools/sdks/backend/sveltekit-sdk/) |
| Env vars | [`.env.example`](../../../.env.example) — `KINDE_CLIENT_ID`, `KINDE_ISSUER_URL`, `KINDE_CLIENT_SECRET`, redirect URLs (all server-only, no `PUBLIC_` prefix) |
| Agent help | [**Kinde Auth Specialist**](../../../.cursor/agents/kinde-auth.md) |

- [ ] Callback URLs match staging/production domains
- [ ] Test user for E2E matches GitHub secrets

### Neon (Postgres)

| Step | Link |
|------|------|
| Create project | [Neon console](https://console.neon.tech/) |
| Staging branch vs production | [Branches](https://neon.tech/docs/manage/branches) |
| Drizzle / migrations | [`database.mdc`](../../../.cursor/rules/database.mdc) |
| RLS | [**Row Level Security**](../../../.cursor/agents/row-level-security.md) agent |

- [ ] `DATABASE_URL` in `.env` (local) and DO App Platform (staging/prod)
- [ ] Never point staging app at production branch

### Upstash Redis (rate limiting)

| Step | Link |
|------|------|
| Create database | [Upstash console](https://console.upstash.com/) |
| REST API | [Upstash Redis REST](https://upstash.com/docs/redis) |

- [ ] `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` in `.env` and DO

### Sentry

| Step | Link |
|------|------|
| Create project | [Sentry](https://sentry.io/) |
| SvelteKit | [Sentry SvelteKit guide](https://docs.sentry.io/platforms/javascript/guides/sveltekit/) |

- [ ] `SENTRY_DSN` in server env (optional until you enable hooks integration)

### DigitalOcean App Platform

| Step | Link |
|------|------|
| Create app (staging) | [App Platform](https://docs.digitalocean.com/products/app-platform/) |
| Env parity | [`staging-parity.mdc`](../../../.cursor/rules/staging-parity.mdc) |
| Agent help | [**DigitalOcean Infrastructure**](../../../.cursor/agents/infra-do.md) |

- [ ] All keys from `.env.example` set in DO for staging (values differ from prod)
- [ ] Health check: `GET /health` (scaffold `src/routes/health/+server.ts`)
- [ ] Auto-deploy staging on merge to `main`; production deploy manual

### Optional — LLM (OpenAI / Anthropic)

Skip if not in P0 scope.

- [ ] Read [README — LLM features](../../../README.md#llm-features-openai--anthropic)
- [ ] Threat model: [`example-llm-chat.md`](../../_artifacts/threat-models/example-llm-chat.md)
- [ ] Agent: [**LLM Security Specialist**](../../../.cursor/agents/llm-security.md)
- [ ] Env: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, quota vars in [`.env.example`](../../../.env.example)

---

## 7. Local development verification

**What this is for:** Confirm the app runs on your computer before shipping. **Developer.** Detail: [dev-security-preflight.md](dev-security-preflight.md).

> **Reference profile:** Smoke checks below assume `sveltekit-neon-kinde-do` (Kinde sign-in, `/api/v1/chat`). Substitute routes and auth flows per [`docs/setup/_artifacts/STACK.md`](../../_artifacts/STACK.md).

1. [ ] Copy `.env.example` to `.env` and fill values from your password manager — never commit `.env`
2. [ ] Run `pnpm dev` (starts local preview + automatic security checks)
3. [ ] Smoke checks:
   - [ ] `GET /health` returns OK
   - [ ] Sign in via Kinde in browser
   - [ ] `(app)/example` form route loads (golden path)
   - [ ] `POST /api/v1/chat` without session → **401**
4. [ ] `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm test:a11y` — [accessibility-testing.md](../../operations/accessibility-testing.md)
5. [ ] `pnpm audit`, `pnpm run audit:osv`

Skip preflight only for debugging: `SKIP_DEV_PREFLIGHT=1` or `pnpm dev:skip-preflight`.

---

## 8. Cursor agents and feature workflow

**What this is for:** Order of Cursor helpers when building each feature (after brief is active).

### Always-on rules

Include **`project-kickoff.mdc`**, `builder-ethos`, `security-core`, `security` (index). Full table: [README — Cursor Rules](../../../README.md#cursor-rules--quick-reference).

### Pre-BUILD order

| Step | Agent / artifact |
|------|------------------|
| 0 | **Project Kickoff** — brief active; manifest `build_ready` ([§2](#2-project-brief--think)) |
| 1 | **Threat Modeller** — `docs/setup/_artifacts/threat-models/<feature>.md` |
| 2 | **DB Architect** |
| 3 | **Secrets & Environment Guardian** |
| 4 | **Route Scaffolder** |
| 5 | **LLM Security Specialist** — if LLM in scope |
| 6 | **Auth specialist** (per `STACK.md`: Kinde, Clerk, or Supabase) — if auth/RBAC changes |
| 7 | **Rate Limiter** |
| 8 | **Input Validation Enforcer** |
| 9 | **Row Level Security** — multi-tenant data |
| 10 | **Test Writer** |
| 11 | **Security Auditor** |

Full table: [AGENTS.md](../../../AGENTS.md). Extended UI/async steps: [.cursor/agents/README.md](../../../.cursor/agents/README.md#recommended-workflow-for-a-new-feature).

### BUILD discipline

- Do not contradict **Decisions registry** (`D-xxx`) without explicit user approval.
- Do not BUILD features outside brief P0 scope without scope change in the brief.
- Sprint phases: [`builder-ethos.mdc`](../../../.cursor/rules/builder-ethos.mdc) — THINK → PLAN → BUILD → REVIEW → TEST → SHIP → REFLECT. After REFLECT, run [retro-and-rules-feedback.md](../../operations/retro-and-rules-feedback.md) or `/retro`.

---

## 9. Staging deploy and CI green

**What this is for:** A test version online and automated checks passing before launch. **Developer / DevOps.**

1. [ ] Deploy staging on DigitalOcean App Platform
2. [ ] Set GitHub variable **`APP_DOMAIN`** (e.g. `yourapp.com` for `staging.yourapp.com` checks)
3. [ ] Open a PR to `main` — all required CI jobs green (including Socket CLI)
4. [ ] Verify [staging parity](../../../.cursor/rules/staging-parity.mdc): headers, rate limits, auth, env keys match production policy
5. [ ] [securityheaders.com](https://securityheaders.com) on staging URL

---

## 10. Before first user / public launch

**What this is for:** Final gates before real users (privacy, security review, checklists). Whole team — not only developers.

Link out to checklists — do not skip items.

| Gate | Document |
|------|----------|
| Pre-launch / release | [`release-checklist.mdc`](../../../.cursor/rules/release-checklist.mdc) |
| **Pre-Launch Tri-Audit (default)** | [**Pre-Launch Tri-Audit**](../../../.cursor/agents/pre-launch-tri-audit.md) + [`audits/_template.md`](../../audits/_template.md) — RED-TEAM + LAWYER + COMPETITOR on staging |
| Security-only alternative | [**Penetration Tester**](../../../.cursor/agents/penetration-tester.md) + [`pentest-reports/_template.md`](../../pentest-reports/_template.md) |
| GDPR / DPAs / privacy policy | [`gdpr-lifecycle.md`](../../privacy/gdpr-lifecycle.md) |
| Incident contacts | [`incident-response.md`](../../operations/runbooks/incident-response.md) — Section 7 |
| Disclosure email | [`SECURITY.md`](../../../SECURITY.md) |
| Security headers | [securityheaders.com](https://securityheaders.com) |

### Typical launch checklist (summary)

- [ ] `release-checklist.mdc` pre-launch mode complete
- [ ] DPAs signed (Kinde, Neon, Sentry, DO, Upstash; LLM vendors if used)
- [ ] Privacy policy published; data inventory complete
- [ ] Rate limiting verified on staging
- [ ] Pre-Launch Tri-Audit report filed (`docs/audits/pre-launch-YYYY-MM-DD.md`) **or** pentest report for security-only scope; Critical/High findings fixed or accepted in writing

---

## 11. Quick reference and maintenance

### Stack

User-defined in **`docs/setup/_artifacts/STACK.md`** (example: [`STACK.md.example`](../_resources/stack/STACK.md.example)). Reference profile `sveltekit-neon-kinde-do` — see [`stack/scaffolds/`](../_resources/stack/scaffolds/README.md).

### When scope changes

- Update `docs/setup/_artifacts/project-brief/project-brief.md` and add `D-xxx` / `Q-xxx` rows; re-run **Project Kickoff** agent to reconcile.
- New P0 feature → new threat model before BUILD.

### Periodic maintenance

- [Quarterly rules review](../../operations/quarterly-rules-review.md)
- [Tabletop exercise](../../operations/tabletop-exercise.md) (every 6 months)
- [CHANGELOG](../../../CHANGELOG.md) when bumping template version in consumer apps

---

*Canonical runbook for greenfield setup. Template maintainers: keep in sync with [docs/setup/README.md](../../README.md) and `project-scaffold.mdc`.*
