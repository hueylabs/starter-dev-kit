---
name: project-brief
description: Interview user to complete the full project brief and write docs/setup/_artifacts/project-brief/project-brief.md. Security-first; one question at a time.
---

# Project Brief skill

## Output

`docs/setup/_artifacts/project-brief/project-brief.md` from [`_template.md`](../../../_artifacts/project-brief/_template.md).

## Process

1. Initialize from template; `status: draft`
2. Find most blocking activation gap
3. One question per turn (see `section-interview.md`)
4. Apply Security Challenge Protocol (`docs/setup/_resources/source/guardrails.md`) on §5, 7, 8, 9, 10, 12, 15, 16
5. Update `D-xxx` / `Q-xxx` and section footers after each answer
6. When activation checklist passes: `status: active`, `last_updated`

## Rules

- Never pre-fill Decisions registry speculatively
- `Blocks: yes` only when BUILD cannot proceed on affected scope
- Stack choices → defer detail to stack-definition; add `D-xxx` linking to `docs/setup/_artifacts/STACK.md`

## Security Challenge Protocol

Embed from `guardrails.md`. Hard-stop on critical auth/validation/rate-limit/secret/XSS/SQL issues unless explicit acceptance logged.
