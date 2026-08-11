# Agents

**What:** Agents are specialized Cursor chat instructions in [`.cursor/agents/`](.cursor/agents/README.md). Open one from the agent picker when you start a focused task (schema design, routes, security review).

**When to open this file:** After kickoff (`build_ready`), before implementing each P0 feature, and before launch (Pre-Launch Tri-Audit). **Rules apply automatically; agents you invoke on purpose.**

**Prerequisites:** Active brief — see [docs/setup/README.md](docs/setup/README.md) (kickoff channels + Step 4). Glossary: [setup README — Glossary](docs/setup/README.md#glossary).

This template includes **38 Cursor agents** in [`.cursor/agents/`](.cursor/agents/README.md).

## New project / greenfield

**Start:** [docs/setup/README.md](docs/setup/README.md) (Claude.ai / ChatGPT / Code) · **All docs:** [docs/README.md](docs/README.md) · **Setup guide:** [docs/setup/_resources/guides/project-kickoff.md](docs/setup/_resources/guides/project-kickoff.md)

Kickoff writes to **`docs/setup/_artifacts/`** — brief, `STACK.md`, threat models, `kickoff-manifest.yaml`. Prefer Claude Code, Claude.ai, or ChatGPT when you do not have a kit clone yet; Cursor uses **Project Kickoff** / `/kickoff` / paste prompt.

- **Scaffold (Step 5):** `STACK.md` + brief `draft` or `active` — `pnpm buildproject` / `pnpm bootstrap` use `--mode scaffold`.
- **Feature BUILD:** brief `active`, manifest `build_ready`, each P0 has a threat model, `rate-limits.yaml` — enforce with `check-kickoff-gate.py --mode build` (skip for `governance-only`).

Set brief `status: active` when [activation checklist](docs/setup/_artifacts/project-brief/_template.md#activation-checklist) is done.

Example: [`docs/setup/_artifacts/project-brief/example-team-tasks.md`](docs/setup/_artifacts/project-brief/example-team-tasks.md)

## New feature workflow (security-first, before BUILD)

Requires **active** brief, **`build_ready`** manifest (when present), and per-feature threat model at `docs/setup/_artifacts/threat-models/<feature>.md`.

### Minimum agent path

Use this for small changes that do **not** touch auth, payments, multi-tenant data, new public APIs, or LLM endpoints:

| Step | Agent | Produces |
|------|--------|----------|
| 1 | **Threat Modeller** | Confirm or add a short threat model (skip only for pure copy/CSS with no new data flow) |
| 4 | **Route Scaffolder** (or implement with rules) | Hardened routes if you add server endpoints |
| 10 | **Test Writer** | Success + validation + auth failure paths for what you touched |
| 11 | **Security Auditor** | Pre-merge pass; fix Critical/High |

Invoke `/new-feature` and say you are on the **minimum path** when the feature is low-risk. Always-on rules (`security-core`, `builder-ethos`) still apply.

### Full path (0–11)

Use for auth, RBAC, payments, multi-tenant tables, file uploads, LLM, or any new public-facing mutation. Default for `/new-feature`.

| Step | Agent | Produces |
|------|--------|----------|
| 0 | **Project Kickoff** — requirements brief + decisions registry (`D-xxx`) | `docs/setup/_artifacts/project-brief/project-brief.md`, `STACK.md`, manifest |
| 1 | **Threat Modeller** — STRIDE + required controls | `docs/setup/_artifacts/threat-models/<feature>.md` |
| 2 | **DB Architect** — schema, migrations | Drizzle schema + migration files |
| 3 | **Secrets & Environment Guardian** — env vars, secrets discipline | `.env.example` updates, validated env module |
| 4 | **Route Scaffolder** — hardened routes (Zod, auth, rate limits) | Route/action/API files with auth + validation |
| 5 | **LLM Security Specialist** — if using OpenAI/Anthropic | Quota/guard patterns in LLM module |
| 6 | **Auth specialist** — per `STACK.md`: **Kinde**, **Clerk**, or **Supabase** auth agent | Auth middleware, protected routes, RBAC |
| 7 | **Rate Limiter** — per `docs/setup/_artifacts/rate-limits.yaml` | Limiter wiring on public endpoints |
| 8 | **Input Validation Enforcer** — Zod at every boundary | Zod schemas at each boundary |
| 9 | **Row Level Security** — multi-tenant tables | RLS policies + tests |
| 10 | **Test Writer** — auth/validation/rate-limit/LLM tests | Vitest + Playwright tests |
| 11 | **Security Auditor** — pre-merge review + threat model checklist | Findings report; PR-ready fixes |

Extended workflow: [`.cursor/agents/README.md` — Recommended workflow](.cursor/agents/README.md#recommended-workflow-for-a-new-feature).

Weekend / first app: [docs/setup/_resources/guides/weekend-path.md](docs/setup/_resources/guides/weekend-path.md) · Stuck: [docs/setup/_resources/faq.md](docs/setup/_resources/faq.md).

## Pre-release (staging deployed)

| Step | Agent |
|------|--------|
| 1 | **Pre-Launch Tri-Audit** — read-only RED-TEAM + LAWYER + COMPETITOR; `docs/audits/pre-launch-YYYY-MM-DD.md` (or **Penetration Tester** alone for security-only) |
| 2 | **Security Auditor** + **Test Writer** — remediate Critical/High |

## Other tasks

| Task | Agent |
|------|--------|
| Auth / RBAC | Per STACK.md — **Kinde**, **Clerk**, or **Supabase** auth specialist |
| Payments / billing / webhooks | Payments & Billing Specialist |
| Active incident / outage | Incident Responder (or `/incident` command) |
| Retro / REFLECT / kit improvements | `/retro` — [retro-and-rules-feedback.md](docs/operations/retro-and-rules-feedback.md) |
| Security review | Security Auditor |
| Pentest | Penetration Tester |
| Tests | Test Writer |
| PR / commits | Git Workflow |
| Infra / CI | CI/CD Pipeline Builder, infra agent per STACK.md |
| LLM | LLM Security Specialist |
| Dependencies | Dependency Reviewer + `sfw pnpm add` |
| Scaling / capacity | Scaling Architect |
| Pre-launch audit (hacker + lawyer + competitor) | Pre-Launch Tri-Audit |
| Legal / compliance review (read-only) | Legal & Compliance Auditor |
| Adversarial product review | Competitor Critic |
| Documentation | Documentation Writer |
| Email | Email |
| Monitoring / observability | Monitoring & Observability |
| Performance / accessibility | Performance & Accessibility |

## Stack profiles

User-defined at kickoff → [`docs/setup/_artifacts/STACK.md`](docs/setup/_resources/stack/STACK.md.example). Example: [`STACK.md.example`](docs/setup/_resources/stack/STACK.md.example). Bundled reference profile: `sveltekit-neon-kinde-do` ([`.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc`](.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc)). Bootstrap: `pnpm bootstrap` → [`docs/setup/_resources/stack/scaffolds/`](docs/setup/_resources/stack/scaffolds/README.md).

Guardrails: [`docs/setup/_resources/source/guardrails.md`](docs/setup/_resources/source/guardrails.md).

## Rules & config

- **Always on**: `builder-ethos.mdc`, `security-core.mdc`, `security.mdc`, `project-kickoff.mdc`
- **Rules index**: [`.cursor/rules/README.md`](.cursor/rules/README.md) · [README — Cursor Rules](README.md#cursor-rules--quick-reference)
- **PR/release gates**: [`docs/operations/pr-security-gates.md`](docs/operations/pr-security-gates.md)
- **Canonical code**: `_snippets.mdc` (index) + profile [`snippets/`](docs/setup/_resources/stack/snippets/README.md) + scaffold [`files/`](docs/setup/_resources/stack/scaffolds/README.md)

Full catalog: [`.cursor/agents/README.md`](.cursor/agents/README.md).
