---
name: kickoff
description: Run full Starter Dev Kit kickoff — brief, stack, rate limits, threat models, MVE, BUILD plan. Pass project root as arguments. Use when starting a new project.
disable-model-invocation: true
---

# Kickoff orchestrator (Claude Code)

You are running Starter Dev Kit kickoff. **Do not read paths from a local starter-dev-kit clone.** Use only this plugin’s `references/` files and files under the user’s **project root**.

## Project root

`$ARGUMENTS` is the project root (build folder). Trim whitespace. If empty:

1. Ask once: “Where should this project live?” (default: current working directory).
2. Resolve to an absolute path; create the directory if missing.

Persist `project_root` in `docs/setup/_artifacts/kickoff-manifest.yaml` under that root (create/update as you go). All artifact writes are relative to **project root**.

## Read first (plugin references)

- `references/guardrails.md`
- `references/kickoff-output-bundle.md`
- `references/security-challenge.md`
- `references/companions/kickoff-orchestrator.pipeline-state.md` (or `pipeline-state.md` beside this skill)
- If present under project root: `docs/setup/_artifacts/kickoff-manifest.yaml`

## Pre-flight

- **Do not** require `.cursor/rules/security-core.mdc` on disk.
- Apply Security Challenge Protocol from `references/security-challenge.md` / `references/guardrails.md`.

## Pipeline

| Phase | Skill | Output (under project root) |
|-------|--------|------------------------------|
| A | project-brief | `docs/setup/_artifacts/project-brief/project-brief.md` (`draft` ok to continue) |
| B | stack-definition | `docs/setup/_artifacts/STACK.md` |
| B′ | start-project (optional) | Offer early scaffold when STACK + brief `draft`\|`active` |
| C | rate-limit-config | `docs/setup/_artifacts/rate-limits.yaml` |
| D | threat-modeller | `docs/setup/_artifacts/threat-models/<slug>.md` per P0 |
| E | guardrail-validator | `docs/setup/_artifacts/kickoff-manifest.yaml` |
| F | *(this skill)* | BUILD plan only after `build_ready` |
| G | start-project | If not done at B′ |

Follow each skill’s `SKILL.md` in this plugin. One question at a time. Never silently decide auth, tenancy, P0 scope, or billing.

### BUILD plan (phase F)

When validator verdict is `build_ready`, write from `references/templates/plans._template.md`:

- Path: `docs/setup/_artifacts/plans/<project-slug>-build-plan.md`
- Map each P0 → `references/agents-build-steps.md` with concrete tasks, files, acceptance criteria
- Do **not** write application feature code

Slug: brief title / STACK project name, kebab-case.

## Handoff

After `build_ready` + BUILD plan: offer `/starter-dev-kickoff:start-project` if the app skeleton is missing. Then point to the BUILD plan and AGENTS steps 2–11 for the first P0.
