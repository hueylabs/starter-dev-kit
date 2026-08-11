---
name: guardrail-validator
description: Validate kickoff artifacts against MVE; write docs/setup/_artifacts/kickoff-manifest.yaml under the project root.
---

# Guardrail Validator (plugin)

## Reads (project root)

- `docs/setup/_artifacts/project-brief/project-brief.md`
- `docs/setup/_artifacts/STACK.md`
- `docs/setup/_artifacts/threat-models/*.md`
- `docs/setup/_artifacts/rate-limits.yaml`
- Plugin: `references/guardrails.md`, `references/kickoff-output-bundle.md`
- `activation-checklist.md` / companions

## Writes

`docs/setup/_artifacts/kickoff-manifest.yaml` per `references/templates/kickoff-manifest.yaml.example` and `references/kickoff-output-bundle.md`. Include `project_root` absolute path.

## Output contract

- **Decision:** PASS | FAIL
- **Scorecard:** each MVE criterion + evidence path
- **Gaps:** exact file/section to fix
- **Verdict:** `build_ready` or remain `draft`/`blocked`

## Rules

- `critical_open` must be 0 for PASS
- Every P0 needs accepted threat model
- `stack_profile` must match STACK `profile`
- Do not set `build_ready` to please the user

## After PASS

Hand back to **kickoff** skill to write the BUILD plan from `references/templates/plans._template.md` and `references/agents-build-steps.md`.
