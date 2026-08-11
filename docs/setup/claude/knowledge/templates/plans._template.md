# BUILD plan: [Project Name]

> **Generated** after kickoff `build_ready` (Claude **kickoff-orchestrator** or Cursor kickoff). Maps P0 features to [AGENTS.md](../../../../AGENTS.md) steps 2–11. Do not substitute for threat models or the project brief.

**Manifest:** `docs/setup/_artifacts/kickoff-manifest.yaml`  
**Brief:** `docs/setup/_artifacts/project-brief/project-brief.md`  
**Stack:** `docs/setup/_artifacts/STACK.md`

---

## Summary

<!-- Elevator pitch, P0 list, stack profile -->

---

## Prerequisites

- [ ] `kickoff-manifest.yaml` → `status: build_ready`
- [ ] Brief `status: active`
- [ ] All P0 threat models `accepted`
- [ ] `rate-limits.yaml` covers public mutations

---

## P0: [feature-slug]

**Threat model:** `docs/setup/_artifacts/threat-models/<slug>.md`

| AGENTS step | Agent | Tasks | Acceptance |
|-------------|-------|-------|------------|
| 2 | DB Architect | | |
| 3 | Secrets Guardian | | |
| 4 | Route Scaffolder | | |
| 5 | LLM Security | N/A or | |
| 6 | Auth specialist | | |
| 7 | Rate Limiter | Tier from rate-limits.yaml | |
| 8 | Input Validation | | |
| 9 | Row Level Security | N/A or | |
| 10 | Test Writer | | |
| 11 | Security Auditor | | |

---

## Parallel tracks (not blocking local BUILD)

- GitHub security — [`github-repo-security-setup.md`](../../_resources/guides/github-repo-security-setup.md)
- Vendor accounts per `STACK.md`

---

## Ship gates

- [`release-checklist.mdc`](../../../../.cursor/rules/release-checklist.mdc)
- Pentest on staging — **Penetration Tester** agent
