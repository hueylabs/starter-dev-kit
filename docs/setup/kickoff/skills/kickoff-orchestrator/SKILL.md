---
name: kickoff-orchestrator
description: Run the full Starter Dev Kit kickoff pipeline — brief, stack, rate limits, threat models, MVE validation. Use when starting a new project with the dev kit.
---

# Kickoff Orchestrator

Run phases in order; resume from `docs/setup/artifacts/kickoff-manifest.yaml` if present.

## Read first

- `docs/setup/kickoff/guardrails.md`
- `docs/setup/kickoff/kickoff-output-bundle.md`
- `docs/setup/artifacts/kickoff-manifest.yaml` (if exists)

## Pre-flight

Verify `.cursor/rules/security-core.mdc` exists (governance kit installed). If missing, stop and point user to `docs/setup/README.md` install section.

## Pipeline

| Phase | Skill | Output |
|-------|-------|--------|
| A | project-brief | `docs/setup/artifacts/project-brief/project-brief.md` |
| B | stack-definition | `docs/setup/artifacts/STACK.md`, optional `.mdc` |
| C | rate-limit-config | `docs/setup/artifacts/rate-limits.yaml` |
| D | threat-modeller | `docs/setup/artifacts/threat-models/<slug>.md` per P0 |
| E | guardrail-validator | `docs/setup/artifacts/kickoff-manifest.yaml` |
| F | app-bootstrap | App skeleton (optional gate — see bundle MVE) |

## Security Challenge Protocol

When any sub-skill raises `critical` or `high`: pause pipeline, resolve or record explicit acceptance before `build_ready`.

## Handoff (when `build_ready`)

> Kickoff complete. Files under `docs/setup/artifacts/`. Run **app-bootstrap** (`pnpm bootstrap`) only when brief is `active`, manifest is `build_ready`, and each P0 has a threat model — bootstrap enforces this gate. Then AGENTS.md step 2 (DB Architect) for first P0. Parallel: GitHub + vendors per `docs/setup/guides/project-kickoff.md`.

See `pipeline-state.md` for resume and failure handling.
