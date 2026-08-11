# Kickoff skills

**Primary kickoff channel for Claude.** Canonical skill prompts — install into a Claude Project or `.cursor/skills/`. Same artifact paths and MVE gate as the Cursor paste prompt at [`prompts/cursor-kickoff.md`](../prompts/cursor-kickoff.md) (including the BUILD plan after `build_ready`).

## Install

```bash
# Example: copy into Cursor project skills
cp -r docs/setup/kickoff/skills/* .cursor/skills/
```

Or attach skill folders to a Claude Project knowledge base.

## Run order

1. **kickoff-orchestrator** — preferred; runs the full pipeline (or invoke sub-skills manually)
2. Manual order:
   - project-brief → stack-definition
   - **optional early scaffold** → app-bootstrap (when STACK + brief `draft`\|`active`)
   - rate-limit-config → threat-modeller (per P0) → guardrail-validator
   - **BUILD plan** → `docs/setup/artifacts/plans/<project-slug>-build-plan.md` (orchestrator; after `build_ready`)
   - app-bootstrap if not done earlier

**Scaffold vs feature BUILD:** Skeleton needs only STACK + brief `draft`\|`active` (`check-kickoff-gate.py --mode scaffold`). Full MVE (`build_ready`) before protected features. Weekend shortcut: [`guides/weekend-path.md`](../../guides/weekend-path.md).

**Cursor alternative:** paste [`prompts/cursor-kickoff.md`](../prompts/cursor-kickoff.md) — same outputs, including BUILD plan.

## Outputs (all under `docs/setup/artifacts/`)

| File | Skill / phase |
|------|----------------|
| `project-brief/project-brief.md` | project-brief |
| `STACK.md` | stack-definition |
| `rate-limits.yaml` | rate-limit-config |
| `threat-models/<slug>.md` | threat-modeller |
| `kickoff-manifest.yaml` | guardrail-validator / orchestrator |
| `plans/<project-slug>-build-plan.md` | orchestrator (after `build_ready`) |
| App skeleton | app-bootstrap (`pnpm bootstrap` / `pnpm buildproject`) |

See [`kickoff-output-bundle.md`](../kickoff-output-bundle.md).

## Shared rules (every skill)

1. Read `guardrails.md`, `kickoff-output-bundle.md`, existing setup files
2. One question at a time; Security Challenge Protocol on risky answers
3. Never silently decide auth, tenancy, P0 scope, billing
4. `D-xxx` only after user confirms
5. Write directly to final paths
6. Do not implement application feature code (scaffold via app-bootstrap is allowed)
