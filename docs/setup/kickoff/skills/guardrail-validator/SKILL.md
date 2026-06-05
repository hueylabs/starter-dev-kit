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
