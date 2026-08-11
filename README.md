# Starter Dev Kit

Security-first dev kit for **any stack**.

> **New here?**
>
> - **Building an app?** [STARTHERE.md](STARTHERE.md) → **[docs/setup/README.md](docs/setup/README.md)** (pick Claude / ChatGPT / Code) → [AGENTS.md](AGENTS.md)
> - **Maintaining the kit?** [CONTRIBUTING.md](CONTRIBUTING.md) · [Keep kickoff packs in sync](docs/setup/_resources/maintaining-distributions.md)
> - **Deep reference** (rules, CI, supply chain): keep reading below

**All docs → [docs/README.md](docs/README.md)** · **Start kickoff:** [docs/setup/](docs/setup/README.md) · **Profiles:** [stack/profiles](docs/setup/_resources/stack/profiles/README.md)

**Template version:** 1.6.0 (see [CHANGELOG.md](CHANGELOG.md))

**Not a deployable app.** Root `package.json` is governance-only (`pnpm bootstrap` materializes app skeletons from profile scaffolds). Deploy from **your** project after kickoff + bootstrap — not from this repo.

---

## What's In This Package

**Layout:** Governance and docs at **repo root**; profile scaffolds under **`docs/setup/_resources/stack/scaffolds/`** (bootstrap via `pnpm bootstrap`). See [project-scaffold.mdc](.cursor/rules/project-scaffold.mdc).

```
.cursor/rules/          ← AI coding rules (24 rule files + stack profiles)
.cursor/agents/         ← 38 specialized agents
.github/                ← CI, CodeQL, Dependabot, issue + PR templates
docs/setup/_resources/stack/
  scaffolds/            ← Per-profile manifest + files/ (bootstrap source)
  snippets/             ← Canonical patterns per profile
scripts/                ← bootstrap-app.sh, sync-kickoff-distributions.sh, CI hints
docs/                   ← See docs/README.md
  setup/                  ← Greenfield: pick channel (claude/ chatgpt/ code/) + artifacts/; extras in resources/
  operations/             ← Ongoing ops + runbooks (incident, DR)
  decisions/              ← ADR folder (link from brief D-xxx rows)
  pentest-reports/        ← Pre-release pentest report template
  privacy/                ← GDPR lifecycle
  api/                    ← API documentation template
.env.example            ← Env var template (Kinde, Neon, Upstash, LLM keys, quotas)
.gitleaks.toml          ← Gitleaks allowlists + CI secret scan config
package.json            ← Orchestrator only (`pnpm bootstrap`); not deployable
AGENTS.md               ← Agent index (security-first workflow)
docs/setup/README.md     ← Start here — pick Claude / ChatGPT / Code
SECURITY.md             ← Responsible disclosure policy
CHANGELOG.md            ← Template release history
CONTRIBUTING.md         ← Maintainer contribution notes
LICENSE                 ← MIT
```

**Not shipped (maintainer-local, gitignored):** `.cursor/plans/`, `.cursor/extensions/`, `.vscode/`

---

## Kickoff channels (primary)

**Start here:** [docs/setup/README.md](docs/setup/README.md)

| Channel | Entry |
|---------|--------|
| **Claude.ai** | [docs/setup/claude/](docs/setup/claude/) |
| **ChatGPT** | [docs/setup/chatgpt/](docs/setup/chatgpt/) |
| **Claude Code** | [docs/setup/code/claude-code/](docs/setup/code/claude-code/) |
| **Cursor** | [docs/setup/code/cursor/](docs/setup/code/cursor/) — `/kickoff`, agent, or paste prompt |

Canonical skill logic (maintainers): [`docs/setup/_resources/source/skills/`](docs/setup/_resources/source/skills/README.md). After template changes: `pnpm sync:kickoff-distributions`.

Full setup story: [docs/setup/README.md](docs/setup/README.md)

---

## Cursor Rules — Quick Reference

**Always on:** `builder-ethos`, `security-core`, `security` (index), `project-kickoff`. **Contextual (globs):** focused topic rules + default stack profile. **On demand:** release-checklist, project-scaffold, `_snippets`.

| Rule | File | Apply | What it enforces |
|------|------|-------|-----------------|
| **Builder Ethos** | `builder-ethos.mdc` | Always | Completeness, search, confusion protocol, sprints |
| **Security core** | `security-core.mdc` | Always | Stack-agnostic auth, validation, secrets, STRIDE |
| **Security index** | `security.mdc` | Always | Points to core + active `STACK.md` profile |
| **Project kickoff** | `project-kickoff.mdc` | Always | `docs/setup/_artifacts/project-brief/project-brief.md`, binding `D-xxx`, THINK gate before BUILD |
| **Stack profile** | `stacks/sveltekit-neon-kinde-do.mdc` | `src/**` | Kinde, `$env`, Upstash limits, pnpm supply chain |
| **Coding Standards** | `coding-standards.mdc` | TS/Svelte | Index + philosophy → links to focused rules |
| **TypeScript** | `typescript.mdc` | TS/Svelte | Strict mode, types, functions, async |
| **SvelteKit** | `sveltekit-patterns.mdc` | `src/**` | Routes, actions, components, a11y |
| **Logging & errors** | `logging-errors.mdc` | `src/**` | Structured logging, error handling |
| **Database** | `database.mdc` | `src/lib/server/**` | Queries, migrations, transactions |
| **Git & PRs** | `git-and-pr.mdc` | All | Conventional commits, review checklist |
| **Performance** | `performance-deps.mdc` | TS/Svelte | Perf, imports, dependencies |
| **Scaling** | `scaling.mdc` | Server, infra | Statelessness, pooling, caching, growth stages |
| **Webhooks** | `webhooks.mdc` | Webhook routes | Signature verify, idempotency, replay protection |
| **Privacy** | `privacy.mdc` | `src/**`, schema | PII classification, retention, export/delete |
| **Docs style** | `docs-style.mdc` | Docs, agents, commands | Plain-English what/why/when headers |
| **Services Layer** | `services-layer.mdc` | `src/**` | Routes, services, components, schemas |
| **Architecture** | `architecture.mdc` | `src/**` | Layer table, build-then-extract |
| **API Envelope** | `api-envelope.mdc` | `api/**` | `{ data }` / `{ error }` for `/api/v1/*` |
| **Testing** | `testing.mdc` | tests + `src/**` | 80% coverage, required scenarios |
| **Snippets** | `_snippets.mdc` | `src/**` | Canonical env, auth, headers, LLM |
| **LLM** | `llm.mdc` | `src/lib/server/llm/**`, `api/v1/**` | OpenAI/Anthropic, quotas, streaming, guards |
| **Staging Parity** | `staging-parity.mdc` | CI/infra/env | Staging = prod security posture |
| **Release Checklist** | `release-checklist.mdc` | On demand | Pre-launch / release gates |
| **Project Scaffold** | `project-scaffold.mdc` | On demand | Bootstrap checklist |

Greenfield install (governance kit, kickoff, `docs/setup/_artifacts/STACK.md`): [docs/setup/README.md](docs/setup/README.md).

---

## Rule Summaries

### Builder Ethos
The foundation. Encodes the principle that AI makes completeness near-zero cost — so there is no longer a valid reason to ship shortcuts, defer tests, or implement 90% of a feature. Four enforced behaviours:

1. **Boil the Lake** — always do the complete thing. The compression table (boilerplate ~100x faster, tests ~50x, features ~30x) is encoded so the AI stops treating shortcuts as time-savers.
2. **Search Before Building** — three-layer framework: tried-and-true → current ecosystem → first principles. Stops the AI from reinventing things that already exist.
3. **Confusion Protocol** — the AI must stop and ask (one question, with a recommendation) rather than guess on architectural, schema, auth, or scope decisions.
4. **Sprint Structure** — Think → Plan → Build → Review → Test → Ship → Reflect. Phases must not be blended. A plan (even one paragraph) must exist before code is written.

### Security
Split for portability (v1.6):

- **`security-core.mdc`** — universal MUSTs (server-side auth, IDOR checks, validation, secrets classification, headers, CSRF principles, STRIDE gates)
- **`stacks/sveltekit-neon-kinde-do.mdc`** — default implementation: Kinde, SvelteKit `$env`, Drizzle/Neon RLS, Upstash rate-limit table, pnpm/Socket supply chain, DO Spaces
- **`docs/setup/_artifacts/STACK.md`** — user-defined stack profile (`docs/setup/_resources/stack/STACK.md.example`)

Legacy `security.mdc §N` references map to **core §N** (universal) or **stack §N** (Kinde, limits, pnpm).

### Coding standards (split rules)

`coding-standards.mdc` is an **index**. Details live in focused rules: `typescript.mdc`, `sveltekit-patterns.mdc`, `logging-errors.mdc`, `database.mdc`, `git-and-pr.mdc`, `performance-deps.mdc`. Copy-paste code lives in `_snippets.mdc`.

### Profile scaffolds (`docs/setup/_resources/stack/scaffolds/`)

After kickoff, run `pnpm bootstrap` (or `bash scripts/bootstrap-app.sh`). Full reference pack: [`sveltekit-neon-kinde-do`](docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/). The shipped `src/` scaffold includes:

| Area | Files |
|------|--------|
| Auth & headers | `hooks.server.ts`, `lib/server/auth.ts` |
| Rate limiting | `lib/server/ratelimit.ts` + global `/api/` limits in hooks |
| Logging & errors | `lib/server/logger.ts`, `errors.ts` |
| Env validation | `lib/server/env.ts` (Zod, fail-fast) |
| LLM (optional) | `lib/server/llm/*`, `routes/api/v1/chat/+server.ts` |
| Examples | `(app)/example` (forms), chat API (JSON + SSE) |

Also copy: ESLint + `eslint-plugin-security`, Husky, commitlint, Vitest (**80%** threshold on `src/lib/`), Playwright.

### Services Layer
Enforces discrete, testable, composable architecture. The core rule: one change should touch one thing.

**Layer table:**

| Layer | Location | Owns | Must not |
|-------|----------|------|---------|
| Service | `src/lib/server/services/[domain].ts` | Business logic, DB queries, external API calls | Know about HTTP or SvelteKit |
| Route | `+page.server.ts`, `+server.ts` | Input parsing, auth check, service calls, response | Contain SQL or business rules |
| Component | `src/lib/components/` | Render UI, local interaction state | Call services or DB |
| Schema | `src/lib/schemas/[domain].ts` | Zod validation + inferred TypeScript types | Import from `$lib/server/` |

Build-then-extract sequence: build inline → extract service → extract components → promote schemas. Never abstract before the feature works.

### Staging Parity
Staging must mirror production's security posture exactly. Covers:
- What must be identical (headers, rate limits, auth config, error handling, TLS)
- What is permitted to differ (domain, secret values, Neon branch, DO instance size)
- Env var parity rules — staging must have all production env var keys
- NeonDB branch strategy — staging on a branch, never the production database
- CI/CD gate — security header check and ZAP scan run against staging before production deploy
- Access control — staging not publicly indexable, IP-restricted if possible
- Hard prohibitions — no `*` CORS, no HTTP, no debug routes, no `NODE_ENV=development`

### Release Checklist
Ten-section gate for production deployments. Two modes: pre-launch (all sections) and standard release (sections 1, 2, 5, 6, 8). Sections:
1. Code quality gates — TypeScript, ESLint, tests, audit
2. Security checks — auth, validation, secrets, headers, rate limiting, threat model filed
3. Auth flows — Kinde callbacks, session invalidation, RBAC
4. Infrastructure — credentials, NODE_ENV, DB privileges, firewall
5. Functional verification — happy path, error paths, responsive, a11y
6. Data and migrations — tested on staging, reversibility, backup
7. Third-party integrations — DPA, credentials, webhooks, failure modes
8. Monitoring — Sentry, logging, alerting, health check
9. Documentation — README, changelog, API docs, runbooks
10. Release sign-off — formal approval with exceptions documented

### Project Scaffold
New project bootstrap in one rule. Includes:
- Full required folder structure with every file annotated (`docs/setup/_artifacts/project-brief/project-brief.md`, `docs/setup/`, `docs/decisions/`)
- Required file contents for hooks, env, auth, errors, logger, ratelimit, LLM module
- Day 0 steps → [docs/setup/README.md](docs/setup/README.md) and [`docs/setup/_resources/guides/project-kickoff.md`](docs/setup/_resources/guides/project-kickoff.md)

### Project kickoff (brief + rule)
Always-on rule and **Project Kickoff** agent for `docs/setup/_artifacts/project-brief/project-brief.md`:
- **Decisions registry** (`D-xxx`), **Open questions** (`Q-xxx`), **Assumptions** (`A-xxx`) — queryable in Cursor
- THINK before PLAN; brief scope gates BUILD; stack choices link to `STACK.md` and ADRs under `docs/decisions/`
- Kickoff writes to `docs/setup/_artifacts/project-brief/project-brief.md` via [Claude skills](docs/setup/_resources/source/skills/README.md) or Cursor · Example: [`example-team-tasks.md`](docs/setup/_artifacts/project-brief/example-team-tasks.md)
- Install + kickoff: [docs/setup/README.md](docs/setup/README.md)

---

## LLM features (OpenAI & Anthropic)

Use when the app calls **LLM APIs** (chat, agents, RAG). Provider and UX mode (streaming vs one-shot) can be decided per feature — the scaffold supports **both**.

### What is included

- **Unified server module** — `src/lib/server/llm/` (`chat.ts`, `client.ts`, `models.ts`, `quotas.ts`, `guard.ts`)
- **Single API** — `POST /api/v1/chat` with `"stream": true` (SSE) or `"stream": false` (JSON)
- **Allowlisted models** — OpenAI and Anthropic entries in `llm/models.ts` (edit before production)
- **Cost controls** — `LLM_DAILY_TOKEN_CAP` per user (Upstash Redis), `LLM_REQUEST_MAX_TOKENS`, `LLM_KILL_SWITCH`
- **Safety** — basic injection checks + optional [LLM Guard](https://github.com/protectai/llm-guard) sidecar via `LLM_GUARD_URL`
- **Rule & agent** — [`llm.mdc`](.cursor/rules/llm.mdc), **LLM Security Specialist** in [`.cursor/agents/llm-security.md`](.cursor/agents/llm-security.md)
- **Threat model example** — [`docs/setup/_artifacts/threat-models/example-llm-chat.md`](docs/setup/_artifacts/threat-models/example-llm-chat.md)

### Environment variables

Add to `.env` (see [`.env.example`](.env.example)):

```env
# At least one provider key (server-only — never PUBLIC_* or VITE_*)
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# Quotas and limits
LLM_DAILY_TOKEN_CAP=100000
LLM_REQUEST_MAX_TOKENS=4096
LLM_MAX_MESSAGE_CHARS=32000

# Optional
# LLM_GUARD_URL=http://localhost:8080   # sidecar POST /scan
# LLM_KILL_SWITCH=false                 # set true to disable AI without redeploying code
```

Also set **provider org budgets and alerts** in the OpenAI/Anthropic dashboards — app quotas are defence-in-depth, not a substitute.

### API usage

Authenticated users only (Kinde session cookie). For local testing, sign in via the browser and use DevTools or Playwright (`E2E_TEST_USER_*` in CI) — **never** paste live session cookies into tickets, chat, or shared terminal logs.

Example non-streaming request (replace cookie with a test session only):

```bash
curl -X POST https://localhost:5173/api/v1/chat \
  -H "Content-Type: application/json" \
  -H "Cookie: <kinde-session-from-browser-devtools>" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{ "role": "user", "content": "Hello" }],
    "stream": false
  }'
```

Streaming: set `"stream": true` — response is `text/event-stream` with `data: {"type":"token","text":"..."}` events, then `{"type":"done","usage":{...}}`. Abort the fetch on the client when the user navigates away (`AbortController` → server passes `request.signal`).

### Workflow with agents

1. **Threat Modeller** — copy [`docs/setup/_artifacts/threat-models/_template.md`](docs/setup/_artifacts/threat-models/_template.md) for the feature (see LLM example above).
2. **LLM Security Specialist** — models, quotas, RAG/tools, streaming.
3. **Route Scaffolder** — never call OpenAI/Anthropic outside `llm/chat.ts`.
4. **Security Auditor** — verify threat-model controls and no prompt logging in production.

**Pre-release:** run [Giskard](https://www.giskard.ai/) (or similar) jailbreak evals in CI. **Do not use Rebuff** (archived).

### When you are not using LLMs

You can omit `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` until needed. Remove or protect `/api/v1/chat` if unused. LLM env vars in `env.ts` are optional except when routes call the LLM module.

---

## GitHub Configuration

### Dependabot (`.github/dependabot.yml`)
Raises automated PRs for security patches weekly. Covers npm/pnpm dependencies, GitHub Actions, and Docker. Groups SvelteKit, Kinde, and Neon ecosystem updates to reduce PR noise. Never auto-bumps major versions.

**One-time setup required:** `pnpm setup:github-security` after first push — [GitHub repo security setup](docs/setup/_resources/guides/github-repo-security-setup.md) (secret scanning, push protection, branch protection on `main`).

Enable in GitHub → Settings → Security → Code security and analysis:
- ✅ Dependabot alerts
- ✅ Dependabot security updates
- ✅ Secret scanning
- ✅ Secret scanning push protection

### Secret Scanning (`.github/secret_scanning.yml` + Gitleaks)
GitHub's built-in secret scanning (enable in repo Settings → Security). Excludes `docs/examples/**`, `tests/fixtures/**`, and `.env.example` (placeholders only). **Do not** commit real secrets to example files — `package.json.example` and other `*.example` files are scanned.

**CI (Gitleaks):** Every PR and push to `main` runs [Gitleaks](https://github.com/gitleaks/gitleaks) on full git history (`.gitleaks.toml` at repo root). No API key required — works on private repos without GHAS. Run locally:

```bash
pnpm audit:secrets
# or: ./scripts/run-gitleaks.sh detect
```

Pre-commit hook (after `pnpm install` at repo root) runs `gitleaks protect --staged` automatically.

### Supply-chain security (zero cost)

Works on **private repos** without GitHub Advanced Security. Total cost: **$0/month** (Socket free tier ~1,000 scans/month).

| Layer | What runs |
|-------|-----------|
| **Install-time** | [Socket Firewall Free](https://docs.socket.dev/docs/socket-firewall-free) (`sfw`) — blocks confirmed malware at registry fetch; **no API key** ([guide](docs/setup/_resources/guides/socket-firewall.md)) |
| CVEs | `pnpm audit` + [OSV-Scanner](https://github.com/google/osv-scanner-action) on every PR |
| Scheduled | Weekly audit + OSV on `main` ([`supply-chain-scheduled.yml`](.github/workflows/supply-chain-scheduled.yml)) |
| Post-install | [Socket CLI](https://docs.socket.dev/) (`socketcli`) — **recommended** on PRs/pushes to `main` when `SOCKET_SECURITY_API_KEY` is set; CI skips with a warning if absent |
| Install scripts | `pnpm approve-builds` + CI lockfile sync ([`check-approve-builds-sync.sh`](scripts/ci/check-approve-builds-sync.sh)) |
| Policy | `minimumReleaseAge: 1440` (1 day) in bootstrapped app `pnpm-workspace.yaml` |
| Process | **Dependency Reviewer** agent before adding packages |

**Setup (consumer app):**

1. Bootstrap app (`pnpm bootstrap`) — copies `pnpm-workspace.yaml`, `.npmrc`, and `scripts/` from profile scaffold.
2. Install [Socket Firewall](https://docs.socket.dev/docs/socket-firewall-free): `npm install -g sfw`. Use **`sfw pnpm install`** and **`sfw pnpm add <pkg>`** locally (see [`docs/setup/_resources/guides/socket-firewall.md`](docs/setup/_resources/guides/socket-firewall.md)).
3. After install, run `pnpm approve-builds` and commit lockfile + workspace config together.
4. Create a free Socket account → [API key for CI](https://docs.socket.dev/docs/create-socket-api-key-for-cicd) → GitHub secret **`SOCKET_SECURITY_API_KEY`** (supply-chain job runs Socket CLI when set; otherwise CI logs a warning and continues).
5. Local: `pnpm audit`, `pnpm run audit:osv` (optional [osv-scanner](https://google.github.io/osv-scanner/) CLI).

**`minimumReleaseAge` (1 day):** blocks installing package versions published in the last 24 hours (protestware / hijack window). Urgent CVE fixes may need `minimumReleaseAgeExclude` in `pnpm-workspace.yaml` — see commented examples in the sveltekit scaffold pack.

**Lockfile-only PRs:** CI requires `package.json` or `pnpm-workspace.yaml` to change whenever `pnpm-lock.yaml` changes (so `allowBuilds` stays in sync). Prefer `pnpm approve-builds` after any lockfile edit. Maintainers may add the PR label **`skip-approve-builds-check`** only when the bump has no new install scripts.

**Weekly monitoring:** [`supply-chain-scheduled.yml`](.github/workflows/supply-chain-scheduled.yml) runs audit + OSV on `main` every Monday; investigate failures in the Actions tab even when no PRs are open.

**GitHub Actions:** workflows pin `uses:` to full commit SHAs; [Dependabot](.github/dependabot.yml) bumps the `github-actions` ecosystem.

**Socket quota exceeded:** rely on audit + OSV + approve-builds (+ Firewall `sfw`) until the next monthly cycle; consider Socket Team only if you need higher limits.

**Paid add-ons (optional):** GitHub Code Security + `dependency-review-action` (private repos), Snyk, Socket Team. CodeQL ([`codeql.yml`](.github/workflows/codeql.yml)) may require GHAS on private repos — not required for the zero-cost stack.

### CI Pipeline (`.github/workflows/ci.yml`)
Runs on every PR and push to main when a consumer app is detected (`pnpm-lock.yaml` + `src/` at repo root). This kit repo runs **secret-scan only**; quality gates run in bootstrapped apps:
- **Secret scan (Gitleaks)** — full git history; always runs (even when `package.json` is absent at repo root)
- TypeScript type check (`pnpm check`)
- ESLint with security plugin (`pnpm lint`)
- Security audit (`pnpm audit --audit-level=high`)
- **Supply chain** job: Socket Firewall install (`sfw`), OSV-Scanner, Socket CLI (when `SOCKET_SECURITY_API_KEY` is set), approve-builds lockfile gate
- Unit and integration tests (`pnpm test`)
- Coverage report (`pnpm test:coverage` — configure Vitest thresholds per `testing.mdc`)
- Production build verification
- **Accessibility** — `pnpm test:a11y` (axe via Playwright) after build when `tests/a11y/` exists
- Security header check against staging (PRs when `APP_DOMAIN` is set — **blocking**)
- Playwright E2E tests (`main` only, against staging)
- OWASP ZAP baseline scan (`main` only, when `APP_DOMAIN` is set)
- CodeQL analysis (`.github/workflows/codeql.yml` — weekly + on PRs)

### Dev server security preflight

When you run `pnpm dev` in a bootstrapped app (see [`docs/setup/_resources/guides/dev-security-preflight.md`](docs/setup/_resources/guides/dev-security-preflight.md)):

1. **Before Vite starts** — static route audit (CSRF, `{@html}`, API auth, env Zod) + Vitest `tests/security/`
2. **When the server listens** — `GET /health`, security headers on `/`, unauthenticated chat API returns 401

Wire `vite.config.example.ts` → `vite.config.ts` with `securityPreflightPlugin()`. Skip with `SKIP_DEV_PREFLIGHT=1` or `pnpm dev:skip-preflight`. Does not replace staging **Penetration Tester** / ZAP in CI.

**Required GitHub secrets:**
```
SOCKET_SECURITY_API_KEY    # Socket free tier — recommended for PRs/pushes to main (supply-chain job skips scan if unset)
TEST_DATABASE_URL          # Test/CI NeonDB branch connection string (also used for build when set)
E2E_TEST_USER_EMAIL        # Kinde test user for Playwright
E2E_TEST_USER_PASSWORD     # Kinde test user password
```

**Optional GitHub secrets** (CI uses safe placeholders when unset — satisfies `env.ts` for `pnpm check` / `pnpm build`):
```
KINDE_CLIENT_SECRET
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
IP_HASH_SECRET             # min 32 chars when set
```

**Required GitHub variables (non-secret):**
```
APP_DOMAIN                 # e.g. yourapp.com (staging header check + E2E/ZAP; job skipped when empty)
KINDE_CLIENT_ID            # Server-only in the app — non-secret enough for a CI "variable", never PUBLIC_-prefixed
KINDE_ISSUER_URL           # Server-only in the app — non-secret enough for a CI "variable", never PUBLIC_-prefixed
```

**Optional GitHub variables:**
```
KINDE_REDIRECT_URL
KINDE_POST_LOGOUT_REDIRECT_URL
```

### Finalization checklist (template maintainers)

When publishing or updating this template:

- [ ] Folders are `.cursor/` and `.github/` (dotted names for consumers)
- [ ] GitHub → Security → enable Dependabot, secret scanning, push protection
- [ ] Set `APP_DOMAIN` and Kinde vars in GitHub Actions variables/secrets
- [ ] Smoke-test: Cursor shows rules; Actions workflow appears on push

---

## Agents

**38 agents** in `.cursor/agents/`. Quick index: [AGENTS.md](AGENTS.md) · full catalog: [.cursor/agents/README.md](.cursor/agents/README.md) · slash commands: [STARTER-KIT-COMMANDS.md](STARTER-KIT-COMMANDS.md#slash-commands-cursor-chat).

**New project:** [docs/setup/README.md](docs/setup/README.md) → [full setup guide](docs/setup/_resources/guides/project-kickoff.md).

**New feature:** requires **active** brief + per-feature threat model; [AGENTS.md](AGENTS.md) steps 0–11 before BUILD. Extended steps: [.cursor/agents/README.md](.cursor/agents/README.md#recommended-workflow-for-a-new-feature).

Invoke **LLM Security Specialist** for any OpenAI/Anthropic integration, streaming chat, token quotas, or RAG/tool calling.

**Pre-release pentest:** Using the **Penetration Tester** agent: authorized scope is staging at `https://staging.<your-domain>`. Audit routes under `src/routes` (and APIs); produce exploit steps, fixes, and verification. File the report from [`docs/pentest-reports/_template.md`](docs/pentest-reports/_template.md).

---

## Documentation

Full index: **[docs/README.md](docs/README.md)**

| Area | Entry |
|------|--------|
| New project | [docs/setup/README.md](docs/setup/README.md) |
| Setup checklist | [docs/setup/_resources/guides/project-kickoff.md](docs/setup/_resources/guides/project-kickoff.md) |
| Ongoing ops | [docs/operations/README.md](docs/operations/README.md) |
| Agents workflow | [AGENTS.md](AGENTS.md) |
| Security disclosure | [SECURITY.md](SECURITY.md) |

Kickoff writes the living brief directly to `docs/setup/_artifacts/project-brief/project-brief.md` (template: [`_template.md`](docs/setup/_artifacts/project-brief/_template.md)). Threat models, pentest reports, GDPR, and incident runbooks are indexed in [docs/README.md](docs/README.md).

---

## Stack Reference

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend + Backend | SvelteKit 2 | Full-stack framework |
| Language | TypeScript (strict) | Type safety |
| Database | NeonDB (Postgres) | Primary data store |
| ORM | Drizzle | Type-safe queries |
| Auth | Kinde | Authentication + RBAC |
| Validation | Zod | Schema validation at all boundaries |
| Rate Limiting | Upstash Redis | Per-endpoint rate limits |
| LLM APIs | OpenAI + Anthropic | Chat + streaming via `src/lib/server/llm/` |
| LLM safety | Basic guard + optional LLM Guard sidecar | Prompt/output scan, daily token caps |
| Error Monitoring | Sentry | Runtime error tracking |
| Logging | Pino | Structured server-side logging |
| Testing | Vitest + Playwright + axe | Unit, integration, E2E, a11y scans |
| Hosting | DigitalOcean App Platform | Deployment |
| CI/CD | GitHub Actions | Automated quality gates |
| Package Manager | pnpm | Dependency management |

---

## Clone and develop (maintainers / developers)

Use this section if you are working on the template repo itself—not your first step for a new app (see [STARTHERE.md](STARTHERE.md) instead).

```bash
git clone https://github.com/hueylabs/starter-dev-kit.git
cd starter-dev-kit
corepack enable
pnpm install                    # root — Husky pre-commit hook
brew install gitleaks           # required for local commits; CI runs Gitleaks regardless
pnpm bootstrap -- --dry-run --skip-kickoff-gate --profile sveltekit-neon-kinde-do   # maintainer preview
pnpm audit:secrets              # optional — full-history Gitleaks (CI parity)
```

- **Gitleaks** must be on `PATH` for commits — the pre-commit hook runs `gitleaks protect --staged` ([`scripts/run-gitleaks.sh`](scripts/run-gitleaks.sh)).
- **Socket Firewall** (`sfw`) is recommended when bootstrapping app deps — see [`docs/setup/_resources/guides/socket-firewall.md`](docs/setup/_resources/guides/socket-firewall.md).
- Maintainer notes: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Maintenance

### When to update these rules

Follow [docs/operations/quarterly-rules-review.md](docs/operations/quarterly-rules-review.md) each quarter. Also update after:

- Security incidents (encode preventive controls in `security-core.mdc` and the active stack profile)
- Architectural decisions (ADR or rule update)
- New third-party services (security + GDPR docs)
- New LLM models or providers (update `llm/models.ts`, `.env.example`, `llm.mdc`, DPAs)

Run [tabletop exercise](docs/operations/tabletop-exercise.md) every 6 months.

### Version history

See [CHANGELOG.md](CHANGELOG.md). Bump template version in README when shipping template updates.

---

## Licence

MIT — use freely, adapt for your project, no attribution required.
