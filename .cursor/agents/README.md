# Cursor Agents — Complete Reference

All agents live in `.cursor/agents/`. They operate within rules in `.cursor/rules/` — **`builder-ethos`**, **`security-core`**, and **`security`** (index) always apply; the active stack profile (`stacks/*.mdc`, default `sveltekit-neon-kinde-do`) activates on `src/**`; other rules activate by glob or when invoked.

---

## How to Invoke

In Cursor, open the agent panel and select by name, or reference in a prompt:
> "Using the DB Architect agent, design a schema for a posts feature with tags."

---

## Security Agents (8)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Penetration Tester** | `penetration-tester.md` | Authorized red-team review — exploit paths, staging PoCs, fixes + verification (pre-release) |
| **Security Auditor** | `security-auditor.md` | Auditing code or a PR for OWASP Top 10 + STRIDE |
| **Threat Modeller** | `threat-modeller.md` | Designing a new feature — model threats before writing code |
| **LLM Security Specialist** | `llm-security.md` | OpenAI/Anthropic chat, streaming, RAG, agents, token quotas |
| **Secrets & Environment Guardian** | `secrets-guardian.md` | Adding env vars, reviewing secret exposure, rotating credentials |
| **Input Validation Enforcer** | `input-validation.md` | Generating Zod schemas, validated form actions, parameterised queries |
| **Dependency Reviewer** | `dependency-reviewer.md` | Evaluating a new npm package; use `sfw pnpm add`; CI: audit, OSV, Firewall, Socket CLI, approve-builds |
| **Rate Limiter** | `rate-limiter.md` | Adding rate limiting, brute-force protection, abuse prevention |

## Development Agents (12)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Route Scaffolder** | `route-scaffolder.md` | Creating a new page, form action, or API endpoint |
| **Kinde Auth Specialist** | `kinde-auth.md` | Setting up auth, protecting routes, RBAC, sessions, callbacks |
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

## Operations Agents (8)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **CI/CD Pipeline Builder** | `cicd-pipeline.md` | Creating or modifying GitHub Actions workflows |
| **DigitalOcean Infrastructure** | `infra-do.md` | Provisioning DO resources, App Platform config, Terraform |
| **Background Jobs** | `background-jobs.md` | Async processing, cron tasks, QStash or pg-boss queues |
| **Email** | `email.md` | Transactional email, templates, queuing, unsubscribe flows |
| **Monitoring & Observability** | `monitoring.md` | Uptime, alerting, Sentry, dashboards, DB performance |
| **DB Query Optimiser** | `db-query-optimiser.md` | Slow queries, EXPLAIN ANALYZE, N+1 patterns, indexes |
| **Performance & Accessibility** | `perf-a11y.md` | Core Web Vitals, WCAG 2.1 AA compliance, bundle size |
| **Documentation Writer** | `docs-writer.md` | API docs, runbooks, ADRs, onboarding guides |

## Workflow Agents (2)

| Agent | File | Invoke when… |
|-------|------|-------------|
| **Project Kickoff** | `project-kickoff.md` | New app or major scope — fill `docs/setup/artifacts/project-brief/project-brief.md`, decisions registry (`D-xxx`) |
| **Git Workflow** | `git-workflow.md` | Commit messages, branch names, PR descriptions, changelogs |

---

**Total: 30 agents · 19 rules · 3 CI workflows (`ci.yml`, `codeql.yml`, `supply-chain-scheduled.yml`) · GitHub templates · profile scaffolds (`docs/setup/stack/scaffolds/`)**

---

## Recommended Workflow for a New Feature

**Greenfield:** [docs/setup/README.md](../../docs/setup/README.md) → [Project kick-off](../../docs/setup/guides/project-kickoff.md) guide → **Project Kickoff** agent (`docs/setup/artifacts/project-brief/project-brief.md`, `status: active`) → [AGENTS.md](../../AGENTS.md) steps 0–11.

**Canonical security-first steps (before BUILD):** [AGENTS.md](../../AGENTS.md) — project brief (step 0) through Security Auditor (steps 1–11).

**Extended steps below** add UI, observability, async work, and PR polish. Skip agents that do not apply to the feature.

Steps **0–11** match [AGENTS.md](../../AGENTS.md) (canonical pre-BUILD order). Steps **12–17** are optional extensions (UI, async, PR polish).

0. **Project Kickoff** → requirements brief + decisions registry (greenfield or major scope change)
1. **Threat Modeller** → model threats before writing any code
2. **DB Architect** → design schema and migrations
3. **Secrets & Environment Guardian** → env vars and `$env` discipline
4. **Route Scaffolder** → hardened route boilerplate
5. **LLM Security Specialist** → if feature uses OpenAI/Anthropic (see `llm.mdc`)
6. **Kinde Auth Specialist** → auth and permission gates (if needed)
7. **Rate Limiter** → rate limiting on public endpoints
8. **Input Validation Enforcer** → Zod schemas for all inputs
9. **Row Level Security** → policies for multi-tenant tables (if needed)
10. **Test Writer** → unit, security, and E2E tests
11. **Security Auditor** → final security audit before merge
12. **Component Library Builder** → required UI components (if needed)
13. **Error Handler & Logger** → error handling and logging
14. **Background Jobs** → async work if needed
15. **Email** → transactional emails if needed
16. **Code Reviewer** → review before opening PR
17. **Git Workflow** → PR description and commit messages

**Pre-release on staging** (after deploy, not before BUILD): [AGENTS.md — Pre-release](../../AGENTS.md#pre-release-staging-deployed) — **Penetration Tester**; file `docs/pentest-reports/<scope>-YYYY-MM-DD.md`; remediate Critical/High; re-run Security Auditor and Test Writer on fixes.

---

## Rules (`.cursor/rules/`)

| Rule | Apply | Enforces |
|------|-------|----------|
| `builder-ethos.mdc` | Always | Completeness, search, confusion protocol, sprints |
| `project-kickoff.mdc` | Always | `docs/setup/artifacts/project-brief/project-brief.md`, binding `D-xxx`, THINK gate |
| `security-core.mdc` | Always | Stack-agnostic security MUSTs |
| `security.mdc` | Always | Index → core + `docs/setup/artifacts/STACK.md` profile |
| `stacks/sveltekit-neon-kinde-do.mdc` | `src/**` | Kinde, `$env`, Upstash limits, pnpm toolchain |
| `coding-standards.mdc` | TS/Svelte | Index → links to focused rules |
| `typescript.mdc` | TS/Svelte | Strict types, functions, async |
| `sveltekit-patterns.mdc` | `src/**` | Routes, components, a11y |
| `logging-errors.mdc` | `src/**` | Logging, error handling |
| `database.mdc` | DB paths | Queries, migrations |
| `git-and-pr.mdc` | All | Commits, PR checklist |
| `performance-deps.mdc` | TS/Svelte | Perf, imports, deps |
| `services-layer.mdc` | `src/**` | Services, routes, components |
| `architecture.mdc` | `src/**` | Layers, build-then-extract |
| `api-envelope.mdc` | `api/**` | JSON envelope |
| `llm.mdc` | `src/lib/server/llm/**`, `api/v1/**` | LLM quotas, guards, streaming |
| `testing.mdc` | tests | 80% coverage policy |
| `_snippets.mdc` | `src/**` | Canonical env, auth, headers |
| `staging-parity.mdc` | CI/infra | Staging security parity |
| `release-checklist.mdc` | On demand | Release gates |
| `project-scaffold.mdc` | On demand | Bootstrap checklist |
