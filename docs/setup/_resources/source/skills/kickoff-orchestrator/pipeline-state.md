# Pipeline state

## Resume

1. Read `docs/setup/_artifacts/kickoff-manifest.yaml` (if present)
2. Skip phases where outputs exist and are complete
3. If STACK + brief `draft`\|`active` but no app skeleton yet — offer early scaffold (B′) before or while continuing MVE
4. Continue from first failing MVE criterion (or next missing phase C–F)

## Failure handling

| State | Action |
|-------|--------|
| `draft` | List gaps from validator; resume relevant skill |
| `blocked` | Unresolved `critical` flags or `Blocks: yes` without deferral |
| `build_ready` | Write BUILD plan (phase F) if missing; then hand off to feature BUILD / AGENTS.md |

## Scaffold vs BUILD

| Goal | Required | Next |
|------|----------|------|
| App skeleton | STACK + brief `draft`\|`active` | app-bootstrap / `pnpm buildproject` |
| Protected features | Brief `active` + `build_ready` + P0 threat models + `rate-limits.yaml` + BUILD plan | AGENTS.md steps 2–11 |

## Do not

- Set `build_ready` with incomplete P0 threat models
- Skip rate-limit coverage for public mutations
- Block scaffold on missing threat models or `build_ready`
- Skip the BUILD plan after `build_ready` (same as Cursor kickoff)
- Weaken guardrails for speed
