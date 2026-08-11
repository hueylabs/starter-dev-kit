# Cursor Agents — Complete Reference

**What:** Specialized Cursor chat personas with checklists and scope gates — so the AI follows security-first workflows instead of improvising.

**Why:** Rules enforce standards automatically; agents add task-specific depth (STRIDE tables, schema design, pentest reports) you invoke when starting that work.

**When:** Day 1 — only **Project Kickoff** (+ **Threat Modeller** per P0). Full list later. Pre-launch — see [STARTER-KIT-COMMANDS.md — Pre-launch audit](../../STARTER-KIT-COMMANDS.md#pre-launch-audit-before-real-users).

All agents live in `.cursor/agents/`. They operate within rules in `.cursor/rules/` — **`builder-ethos`**, **`security-core`**, **`security`** (index), and **`project-kickoff`** always apply; the active stack profile (`stacks/*.mdc`, default `sveltekit-neon-kinde-do`) activates on `src/**`; other rules activate by glob or when invoked. **Rules index:** [`.cursor/rules/README.md`](../rules/README.md).

---

## Choosing between similar agents

| Situation | Use this | Not this |
|-----------|----------|----------|
| First public launch (staging deployed) | **Pre-Launch Tri-Audit** → `docs/audits/pre-launch-YYYY-MM-DD.md` | Running Pentester + Legal + Competitor separately (unless filing RED-TEAM alone) |
| Security-only pre-launch | **Penetration Tester** → `docs/pentest-reports/<scope>-YYYY-MM-DD.md` | Full tri-audit when you only need exploit paths |
| Reviewing a PR before merge | **Security Auditor** | Penetration Tester (staging PoCs) or Tri-Audit (pre-launch only) |
| Exploit paths on staging | **Penetration Tester** | Security Auditor alone |
| Legal pages, cookies, age gates (read-only) | **Legal & Compliance Auditor** | Tri-audit (includes legal as one persona) |
| GDPR export/deletion implementation | **Data Privacy & GDPR** | Legal & Compliance Auditor (audit only, not implementation) |
| Embarrassing UX / competitor dunk review | **Competitor Critic** | Performance & Accessibility (technical a11y, not product roast) |
| Slow DB query | **DB Query Optimiser** | DB Architect (schema design) |
| Capacity / load tests | **Scaling Architect** | Monitoring & Observability (alerting setup) |
| Stripe / billing / webhooks | **Payments & Billing Specialist** | Route Scaffolder alone (misses PCI, idempotency) |
| Active security incident | **Incident Responder** | Penetration Tester (assessment, not live response) |
| Auth provider setup | **Kinde**, **Clerk**, or **Supabase** auth agent per `STACK.md` | Generic Route Scaffolder |

**Slash commands:** `/new-feature`, `/kickoff`, `/pre-launch-audit`, `/release-check`, `/sync-kit`, `/incident`, `/retro` — see [`.cursor/commands/`](../commands/).

**Glossary:** STRIDE, BUILD, `build_ready`, `D-xxx`, `sfw`, RLS, IDOR — [setup README — Glossary](../../docs/setup/README.md#glossary).

---

## How to Invoke

In Cursor, open the agent panel and select by name, or reference in a prompt:
> "Using the DB Architect agent, design a schema for a posts feature with tags."

---

## Security Agents (11)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Pre-Launch Tri-Audit** | `pre-launch-tri-audit.md` | Read-only pre-launch recon — RED-TEAM + LAWYER + COMPETITOR in one report (`docs/audits/pre-launch-YYYY-MM-DD.md`) |
| **Penetration Tester** | `penetration-tester.md` | Authorized red-team review — exploit paths, staging PoCs, fixes + verification (pre-release) |
| **Legal & Compliance Auditor** | `legal-compliance-auditor.md` | Read-only legal/compliance gaps — age gates, legal pages, UGC moderation, marketing email, disclaimers (not legal advice) |
| **Security Auditor** | `security-auditor.md` | Auditing code or a PR for OWASP Top 10 + STRIDE |
| **Threat Modeller** | `threat-modeller.md` | Designing a new feature — model threats before writing code |
| **LLM Security Specialist** | `llm-security.md` | OpenAI/Anthropic chat, streaming, RAG, agents, token quotas |
| **Secrets & Environment Guardian** | `secrets-guardian.md` | Adding env vars, reviewing secret exposure, rotating credentials |
| **Input Validation Enforcer** | `input-validation.md` | Generating Zod schemas, validated form actions, parameterised queries |
| **Dependency Reviewer** | `dependency-reviewer.md` | Evaluating a new npm package; use `sfw pnpm add`; CI: audit, OSV, Firewall, Socket CLI, approve-builds |
| **Rate Limiter** | `rate-limiter.md` | Adding rate limiting, brute-force protection, abuse prevention |
| **Payments & Billing Specialist** | `payments-billing.md` | Stripe checkout, subscriptions, webhooks — PCI boundary, idempotency, server-side pricing |

## Development Agents (14)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Route Scaffolder** | `route-scaffolder.md` | Creating a new page, form action, or API endpoint |
| **Kinde Auth Specialist** | `kinde-auth.md` | Kinde profiles — routes, RBAC, sessions, callbacks |
| **Clerk Auth Specialist** | `clerk-auth.md` | Clerk profiles (Next.js, React Router, Vite SPA) |
| **Supabase Auth Specialist** | `supabase-auth.md` | Supabase Auth profiles — SSR cookies, RLS-aware auth |
| **DB Architect** | `db-architect.md` | Designing a schema, writing a migration, setting up RLS |
| **Row Level Security** | `row-level-security.md` | RLS policies, Kinde→Postgres context, multi-tenancy, admin bypass, testing |
| **Component Library Builder** | `component-library.md` | Building reusable Svelte 5 UI components |
| **Error Handler & Logger** | `error-handler.md` | Structured logging, error handling, Sentry setup |
| **Test Writer** | `test-writer.md` | Vitest unit/integration tests, Playwright E2E tests |
| **Code Reviewer** | `code-reviewer.md` | Senior-level review before opening a PR |
| **Data Privacy & GDPR** | `data-privacy.md` | Data export, account deletion, consent, retention |
| **Rich Text & Content** | `rich-text.md` | Tiptap editor, safe HTML rendering, content image uploads |
| **Refactorer** | `refactorer.md` | Svelte 4→5 migration, service extraction, removing duplication |
| **Debugger** | `debugger.md` | Something is broken — systematic root cause diagnosis |

## Operations Agents (11)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Competitor Critic** | `competitor-critic.md` | Adversarial pre-launch review — top 5 screenshots a rival would dunk on, broken flows, monetization holes |
| **CI/CD Pipeline Builder** | `cicd-pipeline.md` | Creating or modifying GitHub Actions workflows |
| **DigitalOcean Infrastructure** | `infra-do.md` | Provisioning DO resources, App Platform config, Terraform |
| **Background Jobs** | `background-jobs.md` | Async processing, cron tasks, QStash or pg-boss queues |
| **Email** | `email.md` | Transactional email, templates, queuing, unsubscribe flows |
| **Monitoring & Observability** | `monitoring.md` | Uptime, alerting, Sentry, dashboards, DB performance |
| **DB Query Optimiser** | `db-query-optimiser.md` | Slow queries, EXPLAIN ANALYZE, N+1 patterns, indexes |
| **Performance & Accessibility** | `perf-a11y.md` | Core Web Vitals, WCAG 2.1 AA compliance, bundle size |
| **Scaling Architect** | `scaling-architect.md` | Capacity planning, statelessness audit, caching/pooling, growth stages, load tests |
| **Documentation Writer** | `docs-writer.md` | API docs, runbooks, ADRs, onboarding guides |
| **Incident Responder** | `incident-responder.md` | Active security incident or outage — drives runbooks step-by-step |

## Workflow Agents (2)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Project Kickoff** | `project-kickoff.md` | New app or major scope — fill `docs/setup/_artifacts/project-brief/project-brief.md`, decisions registry (`D-xxx`) |
| **Git Workflow** | `git-workflow.md` | Commit messages, branch names, PR descriptions, changelogs |

---

**Total: 38 agents · 24 rules · 7 slash commands · 3 CI workflows (`ci.yml`, `codeql.yml`, `supply-chain-scheduled.yml`) · GitHub templates · profile scaffolds (`docs/setup/_resources/stack/scaffolds/`)**

---

## Recommended Workflow for a New Feature

**Greenfield:** [docs/setup/README.md](../../docs/setup/README.md) → [weekend-path.md](../../docs/setup/_resources/guides/weekend-path.md) (optional) → [Project kick-off](../../docs/setup/_resources/guides/project-kickoff.md) guide → **Project Kickoff** agent → [AGENTS.md](../../AGENTS.md).

**Paths:** [AGENTS.md — Minimum agent path](../../AGENTS.md#minimum-agent-path) for low-risk UI; **full 0–11** (below) for auth, payments, multi-tenant, LLM, or new public mutations. `/new-feature` offers both.

**Canonical security-first steps (before BUILD):** [AGENTS.md](../../AGENTS.md) — project brief (step 0) through Security Auditor (steps 1–11).

**Extended steps below** add UI, observability, async work, and PR polish. Skip agents that do not apply to the feature.

Steps **0–11** match [AGENTS.md](../../AGENTS.md) (canonical pre-BUILD order). Steps **12–17** are optional extensions (UI, async, PR polish).

| Step | Agent | Produces |
|------|--------|----------|
| 0 | **Project Kickoff** | `project-brief.md`, `STACK.md`, `kickoff-manifest.yaml` |
| 1 | **Threat Modeller** | `threat-models/<feature>.md` |
| 2 | **DB Architect** | Schema + migrations |
| 3 | **Secrets & Environment Guardian** | `.env.example`, env validation |
| 4 | **Route Scaffolder** | Hardened routes/actions/APIs |
| 5 | **LLM Security Specialist** | LLM guards/quotas (if applicable) |
| 6 | **Auth specialist** (per `STACK.md`: Kinde, Clerk, or Supabase) | Auth middleware, protected routes |
| 7 | **Rate Limiter** | Rate limits on public endpoints |
| 8 | **Input Validation Enforcer** | Zod schemas |
| 9 | **Row Level Security** | RLS policies (if multi-tenant) |
| 10 | **Test Writer** | Unit + E2E tests |
| 11 | **Security Auditor** | Pre-merge security review |
| 12 | **Component Library Builder** | UI components (if needed) |
| 13 | **Error Handler & Logger** | Logging + Sentry wiring |
| 14 | **Background Jobs** | Queue/cron jobs (if needed) |
| 15 | **Email** | Transactional email (if needed) |
| 16 | **Code Reviewer** | PR-quality review |
| 17 | **Git Workflow** | Commits + PR description |

**Pre-release on staging** (after deploy, not before BUILD): [AGENTS.md — Pre-release](../../AGENTS.md#pre-release-staging-deployed) — **Pre-Launch Tri-Audit** (read-only tri-audit → `docs/audits/pre-launch-YYYY-MM-DD.md`) or **Penetration Tester** alone (`docs/pentest-reports/<scope>-YYYY-MM-DD.md`); remediate Critical/High; re-run Security Auditor and Test Writer on fixes.

---

## Other tasks

| Task | Agent |
|------|--------|
| Auth / RBAC | Per `STACK.md` — **Kinde**, **Clerk**, or **Supabase** auth specialist |
| Payments / billing / Stripe webhooks | Payments & Billing Specialist |
| Active incident / outage | Incident Responder (or `/incident`) |
| Retro / kit improvements | `/retro` → [retro-and-rules-feedback.md](../../docs/operations/retro-and-rules-feedback.md) |
| Security review | Security Auditor |
| Pentest | Penetration Tester |
| Tests | Test Writer |
| PR / commits | Git Workflow |
| Infra / CI | CI/CD Pipeline Builder, infra agent per `STACK.md` |
| LLM | LLM Security Specialist |
| Dependencies | Dependency Reviewer + `sfw pnpm add` |
| Scaling / capacity | Scaling Architect |
| Pre-launch audit (hacker + lawyer + competitor) | Pre-Launch Tri-Audit |
| Legal / compliance review (read-only) | Legal & Compliance Auditor |
| Adversarial product review | Competitor Critic |
| API docs / ADRs / runbooks | Documentation Writer |
| Email / monitoring / perf | Email, Monitoring & Observability, Performance & Accessibility |

---

## Rules (`.cursor/rules/`)

| Rule | Apply | Enforces |
|------|-------|----------|
| `builder-ethos.mdc` | Always | Completeness, search, confusion protocol, sprints |
| `project-kickoff.mdc` | Always | `docs/setup/_artifacts/project-brief/project-brief.md`, binding `D-xxx`, THINK gate |
| `security-core.mdc` | Always | Stack-agnostic security MUSTs |
| `security.mdc` | Always | Index → core + `docs/setup/_artifacts/STACK.md` profile |
| `stacks/sveltekit-neon-kinde-do.mdc` | `src/**` | Kinde, `$env`, Upstash limits, pnpm toolchain |
| `coding-standards.mdc` | TS/Svelte | Index → links to focused rules |
| `typescript.mdc` | TS/Svelte | Strict types, functions, async |
| `sveltekit-patterns.mdc` | `src/**` | Routes, components, a11y |
| `logging-errors.mdc` | `src/**` | Logging, error handling |
| `database.mdc` | DB paths | Queries, migrations |
| `git-and-pr.mdc` | All | Commits, PR checklist |
| `performance-deps.mdc` | TS/Svelte | Perf, imports, deps |
| `scaling.mdc` | Server, infra | Statelessness, pooling, caching, growth stages |
| `webhooks.mdc` | Webhook routes | Signature verify, idempotency, replay protection |
| `privacy.mdc` | `src/**`, schema | PII classification, logging, export/delete |
| `docs-style.mdc` | Docs, agents, commands | Plain-English what/why/when headers |
| `services-layer.mdc` | `src/**` | Services, routes, components |
| `architecture.mdc` | `src/**` | Layers, build-then-extract |
| `api-envelope.mdc` | `api/**` | JSON envelope |
| `llm.mdc` | `src/lib/server/llm/**`, `api/v1/**` | LLM quotas, guards, streaming |
| `testing.mdc` | tests | 80% coverage policy |
| `_snippets.mdc` | `src/**` | Canonical env, auth, headers |
| `staging-parity.mdc` | CI/infra | Staging security parity |
| `release-checklist.mdc` | On demand | Release gates |
| `project-scaffold.mdc` | On demand | Bootstrap checklist |
