# Agents

This template includes **30 Cursor agents** in [`.cursor/agents/`](.cursor/agents/README.md).

## New project / greenfield

**Start:** [docs/setup/README.md](docs/setup/README.md) · **All docs:** [docs/README.md](docs/README.md) · **Claude skills:** [docs/setup/kickoff/skills/README.md](docs/setup/kickoff/skills/README.md) · **Cursor kickoff:** [docs/setup/kickoff/prompts/cursor-kickoff.md](docs/setup/kickoff/prompts/cursor-kickoff.md) · **Setup guide:** [docs/setup/guides/project-kickoff.md](docs/setup/guides/project-kickoff.md)

Kickoff writes to **`docs/setup/artifacts/`** — brief, `STACK.md`, threat models, `kickoff-manifest.yaml`. Use Claude skills, **Project Kickoff** agent, or Cursor prompt; set brief `status: active` when [activation checklist](docs/setup/artifacts/project-brief/_template.md#activation-checklist) is done. Do **not** bootstrap or BUILD until brief is `active`, manifest is `build_ready`, and each P0 has a threat model — `pnpm bootstrap` enforces this gate (skip for `governance-only`).

Example: [`docs/setup/artifacts/project-brief/example-team-tasks.md`](docs/setup/artifacts/project-brief/example-team-tasks.md)

## New feature workflow (security-first, before BUILD)

Requires **active** brief, **`build_ready`** manifest (when present), and per-feature threat model at `docs/setup/artifacts/threat-models/<feature>.md`.

| Step | Agent |
|------|--------|
| 0 | **Project Kickoff** — requirements brief + decisions registry (`D-xxx`) |
| 1 | **Threat Modeller** — STRIDE + required controls |
| 2 | **DB Architect** — schema, migrations |
| 3 | **Secrets & Environment Guardian** — env vars, secrets discipline |
| 4 | **Route Scaffolder** — hardened routes (Zod, auth, rate limits) |
| 5 | **LLM Security Specialist** — if using OpenAI/Anthropic |
| 6 | **Auth specialist** — per `docs/setup/artifacts/STACK.md` (e.g. Kinde Auth Specialist) |
| 7 | **Rate Limiter** — per `docs/setup/artifacts/rate-limits.yaml` |
| 8 | **Input Validation Enforcer** — Zod at every boundary |
| 9 | **Row Level Security** — multi-tenant tables |
| 10 | **Test Writer** — auth/validation/rate-limit/LLM tests |
| 11 | **Security Auditor** — pre-merge review + threat model checklist |

Extended workflow: [`.cursor/agents/README.md` — Recommended workflow](.cursor/agents/README.md#recommended-workflow-for-a-new-feature).

## Pre-release (staging deployed)

| Step | Agent |
|------|--------|
| 1 | **Penetration Tester** — staging; `docs/pentest-reports/<scope>-YYYY-MM-DD.md` |
| 2 | **Security Auditor** + **Test Writer** — remediate Critical/High |

## Other tasks

| Task | Agent |
|------|--------|
| Auth / RBAC | Per STACK.md — often Kinde Auth Specialist |
| Security review | Security Auditor |
| Pentest | Penetration Tester |
| Tests | Test Writer |
| PR / commits | Git Workflow |
| Infra / CI | CI/CD Pipeline Builder, infra agent per STACK.md |
| LLM | LLM Security Specialist |
| Dependencies | Dependency Reviewer + `sfw pnpm add` |

## Stack profiles

User-defined at kickoff → [`docs/setup/artifacts/STACK.md`](docs/setup/stack/STACK.md.example). Example: [`STACK.md.example`](docs/setup/stack/STACK.md.example). Bundled reference profile: `sveltekit-neon-kinde-do` ([`.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc`](.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc)). Bootstrap: `pnpm bootstrap` → [`docs/setup/stack/scaffolds/`](docs/setup/stack/scaffolds/README.md).

Guardrails: [`docs/setup/kickoff/guardrails.md`](docs/setup/kickoff/guardrails.md).

## Rules & config

- **Always on**: `builder-ethos.mdc`, `security-core.mdc`, `security.mdc`, `project-kickoff.mdc`
- **PR/release gates**: [`docs/operations/pr-security-gates.md`](docs/operations/pr-security-gates.md)
- **Canonical code**: `_snippets.mdc` (index) + profile [`snippets/`](docs/setup/stack/snippets/README.md) + scaffold [`files/`](docs/setup/stack/scaffolds/README.md)

Full catalog: [`.cursor/agents/README.md`](.cursor/agents/README.md).
