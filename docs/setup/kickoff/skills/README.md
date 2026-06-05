# Kickoff skills

**Primary kickoff channel for Claude.** Canonical skill prompts — install into a Claude Project or `.cursor/skills/`. Same outputs and MVE gate as the Cursor paste prompt at [`prompts/cursor-kickoff.md`](../prompts/cursor-kickoff.md).

## Install

```bash
# Example: copy into Cursor project skills
cp -r docs/setup/kickoff/skills/* .cursor/skills/
```

Or attach skill folders to a Claude Project knowledge base.

## Run order

1. **kickoff-orchestrator** — runs the pipeline (or invoke sub-skills manually in order)
2. project-brief → stack-definition → rate-limit-config → threat-modeller (per P0) → guardrail-validator → app-bootstrap

**Cursor alternative:** paste [`prompts/cursor-kickoff.md`](../prompts/cursor-kickoff.md) — includes BUILD plan step.

## Outputs (all under `docs/setup/artifacts/`)

| File | Skill |
|------|-------|
| `project-brief/project-brief.md` | project-brief |
| `STACK.md` | stack-definition |
| `rate-limits.yaml` | rate-limit-config |
| `threat-models/<slug>.md` | threat-modeller |
| `kickoff-manifest.yaml` | guardrail-validator / orchestrator |
| App skeleton | app-bootstrap (`pnpm bootstrap`) |

See [`kickoff-output-bundle.md`](../kickoff-output-bundle.md).

## Shared rules (every skill)

1. Read `guardrails.md`, `kickoff-output-bundle.md`, existing setup files
2. One question at a time; Security Challenge Protocol on risky answers
3. Never silently decide auth, tenancy, P0 scope, billing
4. `D-xxx` only after user confirms
5. Write directly to final paths
6. Do not implement application code
