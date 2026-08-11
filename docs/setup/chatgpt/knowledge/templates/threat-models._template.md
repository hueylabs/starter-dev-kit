# Threat Model: [Feature Name]

**Who this is for:** Before building each must-have (P0) feature — write to `docs/setup/_artifacts/threat-models/<feature-slug>.md` via kickoff skills, Cursor prompt, or **Threat Modeller** agent. **Setup:** [docs/setup/README.md](../../README.md).

> **Status**: Draft | Reviewed | Accepted  
> **Author**:  
> **Date**:  
> Kickoff writes directly to `docs/setup/_artifacts/threat-models/<feature-slug>.md` before BUILD. Example: [`example-user-profile.md`](example-user-profile.md).
>
> **Checklist rule:** Use `[ ]` only until implemented and verified — never pre-check `[x]` in examples or drafts.

## System description

<!-- What the feature does in plain language -->

## Actors

<!-- e.g. Anonymous visitor (untrusted), Authenticated user, Admin -->

## Assets at risk

- 

## Trust boundaries crossed

- Client → application server (from `docs/setup/_artifacts/STACK.md`)
- Server → database
- Server → [third-party]

## STRIDE analysis

| Threat | Category | Mitigation | Residual risk |
|--------|----------|------------|---------------|
| | Spoofing | | |
| | Tampering | | |
| | Repudiation | | |
| | Information disclosure | | |
| | Denial of service | | |
| | Elevation of privilege | | |

## Accepted risks

| Risk | Justification | Review date |
|------|---------------|-------------|
| | | |
