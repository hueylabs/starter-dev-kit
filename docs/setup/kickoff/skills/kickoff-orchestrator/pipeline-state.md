# Pipeline state

## Resume

1. Read `docs/setup/artifacts/kickoff-manifest.yaml`
2. Skip phases where outputs exist and checklist marks complete
3. Continue from first failing MVE criterion

## Failure handling

| State | Action |
|-------|--------|
| `draft` | List gaps from validator; resume relevant skill |
| `blocked` | Unresolved `critical` flags or `Blocks: yes` without deferral |
| `build_ready` | Stop orchestrator; hand off to BUILD |

## Do not

- Set `build_ready` with incomplete P0 threat models
- Skip rate-limit coverage for public mutations
- Weaken guardrails for speed
