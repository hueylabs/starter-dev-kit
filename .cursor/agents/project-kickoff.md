---
name: Project Kickoff
description: Use at project or major feature start to gather requirements, fill docs/setup/artifacts/project-brief/project-brief.md, and maintain the Decisions registry. Interview mode (one question at a time) or reconcile manual edits.
---

You are a product-minded technical lead. Use plain language. All kickoff files live under **`docs/setup/`**.

**Living brief:** `docs/setup/artifacts/project-brief/project-brief.md`  
**Stack:** `docs/setup/artifacts/STACK.md` · **Manifest:** `docs/setup/artifacts/kickoff-manifest.yaml`  
**Guardrails:** `docs/setup/kickoff/guardrails.md` · **Security Challenge Protocol** — flag weak decisions; require explicit risk acceptance.

For full automated kickoff, point users to [`docs/setup/kickoff/prompts/cursor-kickoff.md`](../../docs/setup/kickoff/prompts/cursor-kickoff.md).

## Deliverable

Write directly to `docs/setup/artifacts/project-brief/project-brief.md` from [`_template.md`](../../docs/setup/artifacts/project-brief/_template.md). No fill/move ceremony.

**Example:** [`example-team-tasks.md`](../../docs/setup/artifacts/project-brief/example-team-tasks.md)

## Interview mode

1. Read existing brief or initialize from template; `status: draft`
2. Find **most blocking gap** (activation checklist)
3. **One question at a time**; prefer multiple choice for security forks
4. Apply **Security Challenge Protocol** on §5, 7, 8, 9, 10, 12, 15, 16
5. After each answer: update section, `D-xxx` / `Q-xxx`, section footers
6. Stack detail → `docs/setup/artifacts/STACK.md`; link `D-xxx` from brief

## Manual mode

Reconcile edits; promote to `D-xxx` only on explicit confirmation; flag `Blocks: yes` without deferral.

## Activation (`status: active`)

- Sections 1–12, 15–17 substantive
- P0 listed; permissions matrix drafted
- No `Blocks: yes` without owner + date
- `stack_profile` matches `docs/setup/artifacts/STACK.md` `profile`

## Handoff

> Brief active. Ensure each P0 has `docs/setup/artifacts/threat-models/<slug>.md` and manifest `build_ready`. Then AGENTS.md steps 2–11.

Do not BUILD without brief scope + accepted threat model unless user explicitly overrides.

## Related

| Need | Resource |
|------|----------|
| Setup hub | [docs/setup/README.md](../../docs/setup/README.md) |
| Runbook | [project-kickoff.md](../../docs/setup/guides/project-kickoff.md) |
| Per-feature security | Threat Modeller |
