---
name: project-brief
description: Interview to complete the project brief and write docs/setup/_artifacts/project-brief/project-brief.md under the project root. One question at a time.
---

# Project Brief (plugin)

## Project root

Use `project_root` from `docs/setup/_artifacts/kickoff-manifest.yaml` if set; else ask once / use cwd. All paths below are under **project root**.

## Output

`docs/setup/_artifacts/project-brief/project-brief.md` from plugin `references/templates/project-brief._template.md`.

## Process

1. Initialize from template; `status: draft`
2. Find most blocking activation gap
3. One question per turn — see `section-interview.md` (this folder) or `references/companions/project-brief.section-interview.md`
4. Apply Security Challenge Protocol (`references/security-challenge.md` / `references/guardrails.md`) on §5, 7, 8, 9, 10, 12, 15, 16
5. Update `D-xxx` / `Q-xxx` and section footers after each answer
6. When activation checklist passes: `status: active`, `last_updated`

## Rules

- Never pre-fill Decisions registry speculatively
- `Blocks: yes` only when BUILD cannot proceed on affected scope
- Stack choices → defer detail to stack-definition; add `D-xxx` linking to `docs/setup/_artifacts/STACK.md`
- Do **not** read templates from a local kit clone — use plugin `references/` only
