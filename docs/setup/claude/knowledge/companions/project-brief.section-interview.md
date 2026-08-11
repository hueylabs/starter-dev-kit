# Section interview map

| § | Focus | Guardrails | Sample question |
|---|-------|------------|-----------------|
| 1 | Regulatory / data sensitivity | G-PRIV-001, G-PAY-001 | Does this product handle PII, payments, or health data? |
| 2 | Trusted vs untrusted users | G-AUTH-001 | Can anonymous visitors submit data? |
| 3 | Non-goals | — | What must v1 explicitly NOT do? |
| 4 | Security success metrics | G-TEST-001 | How will you verify auth and rate limits in v1? |
| 5 | P0 → threat models | G-STRIDE-001 | List must-haves; each needs `threat-models/<slug>.md` before BUILD |
| 6 | Journey failure modes | G-AUTH-001, G-VAL-001 | What happens when session expires mid-flow? |
| 7 | FR auth/mutations | G-VAL-001, G-AUTHZ-001 | Which FRs modify another user's data? |
| 8 | Permissions matrix | G-AUTHZ-001 | Can Member delete another Member's resource? |
| 9 | Entity ownership / retention | G-DB-001, G-PRIV-002 | Who owns each row? Retention period? |
| 10 | Third-party trust boundaries | G-SEC-001 | What data leaves your app? |
| 11 | NFRs | G-HEADERS-001 | WCAG target? p95 latency? |
| 12 | Data classification | G-PRIV-001, G-SEC-001 | Classify public / internal / PII / secret examples |
| 15 | Staging parity | G-HEADERS-001 | Staging matches production security posture? |
| 16 | Top security risks | G-STRIDE-001 | Top 3 security risks for v1? |
| 17 | Related doc paths | — | Confirm STACK, threat model paths under `docs/setup/_artifacts/` |

§13–14 optional — ask skip or brief answer; do not block activation.
