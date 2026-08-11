---
name: kickoff-orchestrator
description: Run the full Starter Dev Kit kickoff pipeline — brief, stack, rate limits, threat models, MVE validation, BUILD plan. Use when starting a new project with the dev kit.
---

# Kickoff Orchestrator

Run phases in order; resume from `docs/setup/_artifacts/kickoff-manifest.yaml` if present. Same artifact paths and MVE gate as [`cursor-kickoff.md`](../../../code/cursor/cursor-kickoff.md).

## Read first

- `docs/setup/_resources/source/guardrails.md`
- `docs/setup/_resources/source/kickoff-output-bundle.md`
- `docs/setup/_artifacts/kickoff-manifest.yaml` (if exists)
- Weekend / early scaffold: `docs/setup/_resources/guides/weekend-path.md`

## Pre-flight

Verify `.cursor/rules/security-core.mdc` exists (governance kit installed). If missing, stop and point user to `docs/setup/README.md` install section.

## Pipeline

| Phase | Skill | Output |
|-------|-------|--------|
| A | project-brief | `docs/setup/_artifacts/project-brief/project-brief.md` (`draft` ok to continue) |
| B | stack-definition | `docs/setup/_artifacts/STACK.md`, optional `.mdc` |
| **B′** | **Early scaffold (optional)** | Offer **app-bootstrap** when scaffold gate passes — see below |
| C | rate-limit-config | `docs/setup/_artifacts/rate-limits.yaml` |
| D | threat-modeller | `docs/setup/_artifacts/threat-models/<slug>.md` per P0 |
| E | guardrail-validator | `docs/setup/_artifacts/kickoff-manifest.yaml` |
| F | *(orchestrator)* | `docs/setup/_artifacts/plans/<project-slug>-build-plan.md` — **only after** `build_ready` |
| G | app-bootstrap | App skeleton if not already done at B′ |

### Early scaffold (phase B′)

After A+B, **scaffold gate** is satisfied when:

1. `docs/setup/_artifacts/STACK.md` exists
2. Brief frontmatter `status: draft` **or** `active`

Offer to run **app-bootstrap** (`pnpm buildproject` / `pnpm bootstrap`) now. Do **not** require `build_ready`, threat models, or `rate-limits.yaml` for skeleton generation.

If the user scaffolds early, continue C→F afterward before feature BUILD. If they prefer finish-MVE-first, skip B′ and run G after F.

### BUILD plan (phase F)

When validator verdict is `build_ready`, write the plan from [`plans/_template.md`](../../../_artifacts/plans/_template.md):

- Path: `docs/setup/_artifacts/plans/<project-slug>-build-plan.md`
- Map each P0 → AGENTS.md steps 2–11 with concrete tasks, files, acceptance criteria
- Do **not** write application code

Slug: brief title / STACK project name, kebab-case (e.g. `team-tasks`).

## Security Challenge Protocol

When any sub-skill raises `critical` or `high`: pause pipeline, resolve or record explicit acceptance before `build_ready`.

## Handoff

**Scaffold enough (after A+B, or anytime gate passes):**

> STACK + brief `draft`\|`active` → **app-bootstrap** (`pnpm buildproject` / `pnpm bootstrap`). Parallel optional: GitHub + vendors per `docs/setup/_resources/guides/project-kickoff.md`.

**Feature BUILD (after E+F):**

> Manifest `build_ready`, plan at `docs/setup/_artifacts/plans/<project-slug>-build-plan.md`. Open plan → AGENTS.md step 2 (DB Architect) for first P0. Do not implement protected features without accepted threat models.

See `pipeline-state.md` for resume and failure handling.
