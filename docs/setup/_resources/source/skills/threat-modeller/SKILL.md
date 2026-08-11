---
name: threat-modeller-kickoff
description: Produce docs/setup/_artifacts/threat-models per P0 feature before BUILD. STRIDE from STACK trust boundaries.
---

# Threat Modeller (kickoff skill)

## Output

`docs/setup/_artifacts/threat-models/<slug>.md` per [`_template.md`](../../../_artifacts/threat-models/_template.md).

## Per-feature flow

1. Read P0 from brief §5, permissions §8, data §9, `docs/setup/_artifacts/STACK.md`
2. One clarifying question if CRUD/actors vague
3. Assets, actors, trust boundaries (from STACK — not hardcoded vendors)
4. STRIDE table: Threat | Category | Mitigation | Residual risk
5. Map required controls to AGENTS.md steps 2–11
6. Status `Accepted` when user confirms
7. `high`/`critical` residual risk → owner + review date in file and manifest

## Security Challenge Protocol

Flag missing mitigations for auth, validation, rate limits, IDOR, secret exposure. Do not accept empty STRIDE rows.

Align with [`.cursor/agents/threat-modeller.md`](../../../../../.cursor/agents/threat-modeller.md).

See `stride-checklist.md`.
