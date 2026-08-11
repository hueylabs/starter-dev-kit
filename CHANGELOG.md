# Changelog

All notable changes to this template package are documented here.

## [Unreleased]

- **Setup `_resources/` / `_artifacts/`** — guides, stack, FAQ, maintaining-distributions, and `source` live under `docs/setup/_resources/`; kickoff outputs under `docs/setup/_artifacts/`; `docs/setup/` root is the channel picker (`claude/` / `chatgpt/` / `code/`) only

### Added
- **Setup channel folders** — user-facing `docs/setup/claude/`, `chatgpt/`, `code/` (Cursor + Claude Code plugin); maintainer-only `docs/setup/_resources/source/`; removed `docs/setup/start/` and root `plugins/`
- **Kickoff distributions (primary start path)** — Claude Code plugin under `docs/setup/code/claude-code/`, ChatGPT + Claude.ai packs, configurable project root; `start-project` GitHub scaffold handoff
- **Sync gate** — `scripts/sync-kickoff-distributions.sh` (`pnpm sync:kickoff-distributions` / `pnpm check:kickoff-distributions`); CI job `Kickoff distributions`; [maintaining-distributions.md](docs/setup/_resources/maintaining-distributions.md)
- **Distribution sources** — `docs/setup/_resources/source/distributions/` (`security-challenge.md`, `agents-build-steps.md`)

### Changed
- **docs/setup/README.md** — channel picker first (Claude / ChatGPT / Code); `source/` maintainers only
- **STARTHERE / docs hub / AGENTS / root README** — point at `docs/setup/` channels; Claude.ai and ChatGPT do not require cloning before interview
- **Restored ChatGPT kickoff** — under `docs/setup/chatgpt/`
- **Canonical skills** — live under `docs/setup/_resources/source/skills/` (not a user start path)

### Security
- **drizzle-orm ≥ 0.45.2** — bump scaffold pins (`sveltekit-neon-kinde-do` package.json + DO/Vercel manifests) for CVE-2026-39356 / GHSA-gpj5-g38j-94v9 (SQL injection via identifier escaping); `drizzle-kit` → `^0.31.0`

### Added (earlier unreleased)
- **Weekend path** — `docs/setup/_resources/guides/weekend-path.md` (default full scaffold → `pnpm dev`; defer MVE); linked from `STARTHERE.md`, setup README, docs hub
- **FAQ / troubleshooting** — `docs/setup/_resources/faq.md` (scaffold vs BUILD gates, stub profiles, Cursor agent picker, error → fix matrix)
- **Minimum agent path** — `AGENTS.md` + `/new-feature` document light path (Threat → Route → Test → Auditor) vs full 0–11
- **Glossary** — RLS, ADR, `sfw` in setup README glossary
- **Cursor slash commands** — `.cursor/commands/` (`/kickoff`, `/new-feature`, `/pre-launch-audit`, `/release-check`, `/sync-kit`, `/incident`, `/retro`); documented in `STARTER-KIT-COMMANDS.md`
- **Auth specialist agents** — `clerk-auth.md`, `supabase-auth.md` (alongside Kinde); AGENTS.md step 6 routes per `STACK.md`
- **Payments & Billing Specialist** — Stripe checkout, subscriptions, webhooks; guardrails G-PAY-*
- **Incident Responder** — drives incident-response and disaster-recovery runbooks; `/incident` command
- **Rules:** `webhooks.mdc` (G-WEBHOOK-*), `privacy.mdc` (G-PRIV-*), `docs-style.mdc` (plain-English what/why/when)
- **REFLECT process** — `docs/operations/retro-and-rules-feedback.md`; linked from `builder-ethos.mdc`
- **Example artifacts** — `docs/decisions/001-kinde-auth.md`, `docs/setup/_resources/stack/kickoff-manifest.yaml.example`, bundled `scripts/load/smoke.js` (k6)
- **Cursor hooks** — `.cursor/hooks.json` secret-leak guard (Gitleaks on git commit/push/add)
- **Pre-Launch Tri-Audit agents** — `pre-launch-tri-audit`, `legal-compliance-auditor`, `competitor-critic`; `docs/audits/_template.md`; default pre-launch gate in `AGENTS.md` and `release-checklist.mdc` §2b
- **Scaling support** — `scaling-architect` agent, `.cursor/rules/scaling.mdc`, `docs/operations/scaling.md`; stack profile §16 extension
- **`STARTER-KIT-COMMANDS.md`** — plain-English command reference for new builders
- **`scripts/setup/`** — `github-repo-security.sh`, `post-scaffold.sh`; `pnpm setup:github-security` and `pnpm verify:github-security`
- **`.gitleaksignore`** — historical fingerprint allowlist for full-history scans
- **`.cursor/rules/README.md`** and **`docs/setup/_artifacts/README.md`** — rules and kickoff artifact indexes
- **`pnpm buildproject`** — one command to install governance kit (`--app`), verify **scaffold** gate (`STACK.md` + brief `draft`\|`active`), and bootstrap; full MVE is for feature BUILD
- **Bootstrap / BUILD kickoff gates** — `scripts/scaffold/check-kickoff-gate.py --mode scaffold` (skeleton) vs `--mode build` (brief `active`, manifest `build_ready`, P0 threat models, rate-limits); `--skip-kickoff-gate` for maintainer dry-runs only
- **Profile-driven scaffolds** — `docs/setup/_resources/stack/scaffolds/` + `snippets/` per catalog profile; `scripts/bootstrap-app.sh` + `pnpm bootstrap`; `scaffolds/_template/` for custom profiles; `scripts/scaffold-init-profile.sh` for maintainers
- **app-bootstrap kickoff skill** — materialize app skeleton after scaffold gate; stack-definition writes `scaffold.manifest` / `scaffold.snippets` in `STACK.md`
- **Stack profiles catalog** — [`docs/setup/_resources/stack/profiles/`](docs/setup/_resources/stack/profiles/README.md) with lean `governance-only` plus SvelteKit, Next.js, and React (Router 7 / Vite SPA / Hono API) combos; bundled `governance-only.mdc`
- **Guardrail-first kickoff** — `docs/setup/` hub with `guardrails.md`, `kickoff-output-bundle.md`, MVE manifest gate, six kickoff skills, and [`docs/setup/code/cursor/cursor-kickoff.md`](docs/setup/code/cursor/cursor-kickoff.md)
- **Stack-agnostic framing** — living `docs/setup/_artifacts/STACK.md`; `_profile-template.mdc`; Security Challenge Protocol across skills
- [`docs/setup/README.md`](docs/setup/README.md) — greenfield setup guide with post-copy layout table (files that change path during install)
- **Gitleaks CI secret scan** — `.gitleaks.toml` + `secret-scan` job in `.github/workflows/ci.yml`
- **Project kickoff brief** — template, example, `project-kickoff.mdc`, **Project Kickoff** agent
- [`docs/decisions/README.md`](docs/decisions/README.md) — ADR folder

### Changed (earlier unreleased)
- **Claude kickoff skills aligned with kit contract** — orchestrator early scaffold (B′) after STACK + draft brief; BUILD plan phase after `build_ready` (`plans/<slug>-build-plan.md`); skills README + pipeline-state + validator handoff + bundle Tier 5b; section-interview guardrail IDs fixed (`G-PRIV-*` not `G-DATA`)
- **Scaffold vs BUILD gate docs synced to code** — artifacts README, kickoff prompt/command, project-kickoff guide, brief checklist, scaffolds README, `build-project.sh` next-steps/help, app-bootstrap + kickoff-orchestrator skills, CHANGELOG historical gate wording; scaffold = STACK + brief draft|active; full MVE before feature BUILD only
- **Full vs stub warnings louder** — setup Step 5 callout, profiles README Day-1 note, `apply-manifest.py` stub stderr, post-scaffold tip
- **Removed `templates/`** — SvelteKit reference app migrated to `scaffolds/sveltekit-neon-kinde-do/files/`; kit `package.json` no longer proxies `pnpm dev/test` to templates; CI quality gates skip when no app `src/` at root
- **`_snippets.mdc`** — thin index routing to profile snippets + scaffold packs via `STACK.md`
- **Removed `prompts/`** — legacy Custom GPT / npm-publish scratch notes; kickoff lives in `docs/setup/_resources/source/skills/` and `docs/setup/_resources/source/prompts/`
- **Documentation hub** — [`docs/README.md`](docs/README.md) indexes all docs; [`docs/operations/README.md`](docs/operations/README.md) for ongoing ops
- **Runbook naming** — `docs/setup/runbooks/` → `docs/setup/_resources/guides/` (setup checklists); `docs/runbooks/` → `docs/operations/runbooks/` (incident, DR)
- **Root README** — Documentation section slimmed; points to `docs/README.md`
- **`docs/setup/` reorganized** — `kickoff/`, `stack/`, `artifacts/`, `guides/`; generated files under `docs/setup/_artifacts/`
- **Removed Custom GPT references** — kickoff via [`docs/setup/_resources/source/skills/`](docs/setup/_resources/source/skills/README.md) (Claude) plus Cursor prompt/agent
- **Removed npm publish** — workflow, pack scripts, `.npmignore`, and registry packaging config (git clone only)
- **Single install path** — removed Path A/B; governance kit install + optional `templates/` reference app
- **Canonical paths** — brief, threat models, manifest, rate limits under `docs/setup/` (no fill/move)
- **Root README** — minimal pointer to `docs/setup/`; `STARTHERE.md` redirects
- **Setup docs consolidated** under [`docs/setup/`](docs/setup/) — quick start (`README.md`), kickoff runbook, GitHub security, dev preflight, socket-firewall, brief template, `STACK.md.example`; root `STARTHERE.md` redirects
- **Copy commands** — canonical block includes `.gitleaks.toml`; `STACK.md.example` and brief template paths updated to `docs/setup/`
- **README** — clone-and-develop section for GitHub; package tree reflects `docs/setup/` layout
- **Setup docs audit** — aligned Path A/B copy commands; fixed kickoff TOC anchors (§9, §11); AGENTS steps 0–11 wording; `project-kickoff.mdc` STACK links
- **README + project-scaffold** — package tree matches repo layout; scaffold documents template pack vs BUILD
- **Plain-language setup instructions** — [`docs/setup/README.md`](docs/setup/README.md) and [`project-kickoff.md`](docs/setup/_resources/guides/project-kickoff.md) rewritten for fill-in/move/GUI-first flow; glossary and “Without Terminal” alternatives; entry points (`README`, `AGENTS`, kickoff agent/rules) and tier-3 doc headers aligned

- **Socket CLI CI docs** — README clarifies supply-chain job skips Socket CLI scan with a warning when `SOCKET_SECURITY_API_KEY` is unset (recommended, not blocking)
- **Bootstrap/sync scripts** — `apply-manifest.py` copies `scripts/setup/`; `sync-starterkit.sh` syncs `docs/audits/` and `scripts/setup/`; `check-kickoff-gate.py` minimal YAML fallback without PyYAML
- **Rules index** — 24 topic rules (added `webhooks.mdc`, `privacy.mdc`, `docs-style.mdc`); `_profile-template.mdc` `globs: []` so template does not auto-apply; stack profile activation note in `stacks/README.md`
- **Agent catalog** — 38 agents (added Clerk/Supabase auth, Payments & Billing, Incident Responder)
- **Pre-launch ship path** — Step 7 and `project-kickoff.md` §10 default to Pre-Launch Tri-Audit; `pr-security-gates.md` §2b gate added

## [1.6.0] — 2026-05-21

### Added

- **Security split (stack portability)** — `security-core.mdc` (always on, agnostic MUSTs); `stacks/sveltekit-neon-kinde-do.mdc` (default implementation); `stacks/README.md`; [`docs/setup/_resources/stack/STACK.md.example`](docs/setup/_resources/stack/STACK.md.example)
- README **install bundles** (rules-only vs full) and `STACK.md` copy step
- **Dev security preflight** — `pnpm dev` runs static route audit, `tests/security/`, and HTTP smoke on server listen ([`docs/setup/_resources/guides/dev-security-preflight.md`](docs/setup/_resources/guides/dev-security-preflight.md))
- `templates/scripts/dev-preflight.mjs`, `security-static-audit.mjs`, `dev-server-security-check.mjs`, `vite-security-preflight.mjs`
- `templates/src/routes/health/+server.ts`, `templates/vite.config.example.ts`, `templates/tests/security/preflight.test.ts`
- **Penetration Tester** agent ([`.cursor/agents/penetration-tester.md`](.cursor/agents/penetration-tester.md)) — authorized red-team review with exploit steps, fixes, and verification (complements Security Auditor)
- [`docs/pentest-reports/_template.md`](docs/pentest-reports/_template.md) — pentest report template for pre-release audits

### Changed

- `security.mdc` is now an **index/shim** to core + stack profile (legacy `security.mdc §N` → core or stack §N)
- `AGENTS.md` — stack profiles table; always-on rules list `security-core` + `security` index
- Rate-limit numeric table **single source**: `stacks/sveltekit-neon-kinde-do.mdc` §9 (not duplicated in core)
- **Security Auditor** — escalate to Penetration Tester for exploit-path and staging PoC work
- Agent catalog: 29 agents (was 28); README, release checklist, and security testing gates updated for split rules
- **Rules/agents audit** — `contactLimiter` / `magicLinkLimiter` in snippets and templates; aligned rate-limiter, route-scaffolder; unified workflows (`AGENTS.md` canonical, pentest pre-release); PR pentest checkbox; narrowed `api-envelope` glob; `background-jobs` Zod example; `isomorphic-dompurify` in `package.json.example`
- [`docs/operations/pr-security-gates.md`](docs/operations/pr-security-gates.md) — manual vs CI gates; optional `check-security-docs-hint.sh` (warn on PR; `STRICT_SECURITY_DOCS=1` to fail)
- [`example-user-profile.md`](docs/setup/_artifacts/threat-models/example-user-profile.md) — `[x]` controls aligned to golden-path route; `AGENTS.md` testing precedence vs Cursor user rules

## [1.5.2] — 2026-05-19

### Added

- `templates/src/hooks.server.ts`: request logging (5xx, API 4xx except 404, slow requests >1s) and auth events (login success/failure on Kinde callback, logout with hashed IP)
- `templates/src/lib/server/hooks-paths.ts` + unit tests
- PR label `skip-approve-builds-check` for approve-builds lockfile gate (documented in README)

### Changed

- `logging-errors.mdc`, `_snippets.mdc`, `templates/README.md` — document hook logging sequence
- README supply-chain: `minimumReleaseAgeExclude`, weekly workflow monitoring, Actions SHA policy, lockfile override label
- `cicd-pipeline.md` agent points to canonical `ci.yml` + supply-chain jobs (no stale `@v4` examples)
- `AGENTS.md`, `pnpm-workspace.yaml` comments for CVE exclude list

## [1.5.1] — 2026-05-19

### Added

- **Socket Firewall Free** (`sfw`) at install time: CI uses [`socketdev/action`](https://github.com/SocketDev/action) (`mode: firewall`) + `sfw pnpm install` in `ci.yml`, `supply-chain-scheduled.yml`, and `codeql.yml`
- [`docs/setup/_resources/guides/socket-firewall.md`](docs/setup/_resources/guides/socket-firewall.md) — local `sfw pnpm add` / optional shell alias

### Changed

- README supply-chain table distinguishes install-time Firewall (no API key) vs post-install `socketcli` (`SOCKET_SECURITY_API_KEY`)
- `security.mdc` §11, Dependency Reviewer agent, `templates/README.md`, PR template updated for `sfw`

## [1.5.0] — 2026-05-19

### Added

- Zero-cost supply-chain CI: OSV-Scanner, Socket (`SOCKET_SECURITY_API_KEY` required on `main`), `check-approve-builds-sync.sh`
- Weekly [`supply-chain-scheduled.yml`](.github/workflows/supply-chain-scheduled.yml) (audit + OSV on `main`)
- [`templates/pnpm-workspace.yaml`](templates/pnpm-workspace.yaml) with `minimumReleaseAge: 1440`; [`templates/.npmrc`](templates/.npmrc)
- `packageManager` and `audit:osv` script in `package.json.example`

### Changed

- GitHub Actions in `ci.yml`, `codeql.yml`, and new workflows pinned to commit SHAs (Dependabot updates `github-actions`)
- `security.mdc` §11 documents full zero-cost dependency stack; release checklist and Dependency Reviewer agent updated
- README supply-chain section and required `SOCKET_SECURITY_API_KEY` secret

## [1.4.1] — 2026-05-19

### Security (documentation)

- `data-privacy.md` agent aligned with `gdpr-lifecycle.md` (deletion controls, `PUBLIC_KINDE_ISSUER_URL`, export rate limit)
- `gdpr-lifecycle.md`: account deletion with `assertSameOrigin`, rate limit, Zod confirmation, Kinde ID clarity; LLM DPAs/inventory; data export section
- `incident-response.md`: safe secret search (no literal grep); Kinde session revocation via dashboard/API docs
- `secret_scanning.yml`: removed broad `**/*.example` ignore; README documents scanning policy
- `docs/api/_template.md`: auth modes, CSRF/origin, rate limits, handler sketch
- `SECURITY.md`: removed PGP claim without published key
- Threat model examples: no false `[x]`; avatar SSRF note; LLM GDPR checklist row
- `security.mdc` / `origin.ts` / `templates/README.md`: documented `assertSameOrigin` vs missing `Origin`

## [1.4.0] — 2026-05-19

### Added

- `IP_HASH_SECRET` env var; HMAC-SHA256 `hashIp` for logs and auth rate-limit keys
- `toProviderMessages()` — server-owned system prompt; user-only chat schema
- Atomic LLM quotas: `reserveQuota`, `reconcileQuota`, `releaseQuota`
- Unit tests: origin, messages, quotas, chat route, hooks path routing; Vitest env mocks
- Playwright smoke spec: `tests/e2e/security-smoke.spec.ts`

### Changed

- Chat API: `requireApiAuth`, `assertSameOrigin`, no duplicate per-route rate limit
- Streaming: buffer tokens until `scanResponse` passes, then replay SSE
- `authLimiter` wired on `/api/auth/*` (excludes `kinde_callback`)
- CSP: `base-uri 'self'`, `object-src 'none'`
- LLM Guard sidecar response validated with Zod; generic public error codes on chat route
- `requireAuth` / `requireApiAuth` use `locals.user` when populated
- `example-llm-chat.md` threat model controls marked complete (reverted in 1.4.1 — examples use `[ ]` only)

## [1.3.0] — 2026-05-19

### Added

- LLM module: OpenAI + Anthropic (`src/lib/server/llm/`), unified `runChat` / `runChatStream`
- `POST /api/v1/chat` — request/response and SSE streaming (`stream: true`)
- Per-user daily token quotas (`LLM_DAILY_TOKEN_CAP`), kill switch, optional LLM Guard sidecar URL
- `llm.mdc` rule, **LLM Security Specialist** agent, `example-llm-chat.md` threat model
- Unit tests: models, guard, chat schema

### Changed

- `env.ts` / `.env.example` — LLM provider keys and quota env vars
- `package.json.example` — `openai`, `@anthropic-ai/sdk`
- Agent catalog: 28 agents, 18 rules

## [1.2.0] — 2026-05-19

### Added

- `templates/src/lib/server/ratelimit.ts`, `logger.ts`, `hashIp.ts`, `origin.ts`
- Global API rate limiting + Kinde locals population in `hooks.server.ts`
- Optional Sentry init; CSP nonce via `%sveltekit.nonce%`; staging `X-Robots-Tag`
- Golden route: `src/routes/(app)/example/+page.server.ts`
- `docs/setup/_artifacts/threat-models/example-user-profile.md`, root and `templates/.gitignore`
- Runtime security dependencies in `package.json.example`

### Changed

- Unified STRIDE format across `security.mdc`, `_template.md`, Threat Modeller agent
- `templates/README.md` — full bootstrap (`.github/`, `.env.example`, `.gitignore`)
- `AGENTS.md` — security-first feature workflow
- `release-checklist.mdc`, PR template, Security Auditor — threat model gates
- `CODEOWNERS` — paths under `templates/src/`
- `.env.example` — optional `DATABASE_SERVICE_URL`

## [1.1.0] — 2026-05-19

### Added

- `templates/` — ESLint, Husky, commitlint, Vitest (80% coverage), Playwright, Prettier, tsconfig strict
- `.github/ISSUE_TEMPLATE/` — bug, feature, security redirect
- `.github/workflows/codeql.yml`
- `docs/operations/quarterly-rules-review.md`, `tabletop-exercise.md`
- Split rules: `typescript`, `sveltekit-patterns`, `database`, `logging-errors`, `git-and-pr`, `performance-deps`, `_snippets`

### Changed

- `coding-standards.mdc` → index linking to focused rules
- `security.mdc` trimmed — canonical code in `_snippets.mdc`
- `project-scaffold.mdc` references `_snippets` + `templates/`
- CI coverage step documents Vitest thresholds (fails when configured)

## [1.0.0] — 2026-05-19

### Added

- `.cursor/rules/`: builder-ethos, security, coding-standards, services-layer, staging-parity, release-checklist, project-scaffold, architecture, api-envelope, testing
- `.cursor/agents/`: 27 specialized agents
- `.github/`: CI workflow, Dependabot, secret scanning config
- `docs/privacy/gdpr-lifecycle.md`, `docs/operations/runbooks/incident-response.md`, `docs/operations/runbooks/disaster-recovery.md`
- `.env.example`, `LICENSE`, `AGENTS.md`, PR template, `CODEOWNERS`, `.cursorignore`
- `docs/setup/_artifacts/threat-models/_template.md`, `docs/api/_template.md`

### Changed

- Always-on rules reduced to `builder-ethos` and `security`; other rules use file globs
- Unified env validation (`$env` modules, `PUBLIC_KINDE_*`)
- CI: blocking security header check, ZAP baseline on `main`, coverage step documented
- Resolved contradictions: coverage policy, NODE_ENV, API envelope, staging Kinde wording
