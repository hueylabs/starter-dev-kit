---
name: guardrail-validator
description: Validate kickoff artifacts against MVE checklist; write docs/setup/artifacts/kickoff-manifest.yaml with PASS/FAIL scorecard.
---

# Guardrail Validator skill

## Reads

- `docs/setup/artifacts/project-brief/project-brief.md`
- `docs/setup/artifacts/STACK.md`
- `docs/setup/artifacts/threat-models/*.md`
- `docs/setup/artifacts/rate-limits.yaml`
- `docs/setup/kickoff/guardrails.md`

## Writes

`docs/setup/artifacts/kickoff-manifest.yaml` per `kickoff-output-bundle.md` schema.

## Output contract

- **Decision:** PASS | FAIL
- **Scorecard:** each MVE criterion + evidence path
- **Gaps:** exact file/section to fix
- **Verdict:** `build_ready` or remain `draft`/`blocked`

## Rules

- `critical_open` must be 0 for PASS
- Every P0 needs accepted threat model
- `stack_profile` must match STACK `profile`
- See `activation-checklist.md`

Do not set `build_ready` to please the user — enforce MVE.

## After PASS (`build_ready`)

Hand back to **kickoff-orchestrator** (or Cursor kickoff) to write
`docs/setup/artifacts/plans/<project-slug>-build-plan.md` from
[`plans/_template.md`](../../../artifacts/plans/_template.md). The BUILD plan is
required before feature BUILD handoff — same as Cursor kickoff — but is **not**
an MVE input (validator does not fail if the plan file is missing yet).
