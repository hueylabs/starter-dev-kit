# Incident response

**Who:** On-call developer or team lead during an active security incident or catastrophic outage.

**What:** Invokes the **Incident Responder** agent to walk the runbooks step-by-step — triage, evidence, GDPR 72h clock, comms, post-mortem.

**When:** You suspect unauthorized access, data breach, credential leak, or production is down and users are affected.

**Why:** Under pressure, teams skip steps (evidence preservation, breach notification clock, comms). A structured runbook reduces panic-driven mistakes.

---

## Immediate actions (first 5 minutes)

1. Open the **Incident Responder** agent ([incident-responder.md](../agents/incident-responder.md)).
2. State: what you observed, when, which environment (staging/production), and whether user data may be involved.
3. Follow the agent — it drives [docs/operations/runbooks/incident-response.md](../../docs/operations/runbooks/incident-response.md).

---

## Runbook quick links

| Situation | Runbook |
|-----------|---------|
| Security incident (breach, unauthorized access) | [incident-response.md](../../docs/operations/runbooks/incident-response.md) |
| Catastrophic outage / data loss | [disaster-recovery.md](../../docs/operations/runbooks/disaster-recovery.md) |
| Practice drill (every 6 months) | [tabletop-exercise.md](../../docs/operations/tabletop-exercise.md) |

---

## Ground rules

- **Read-only recon first** — do not delete logs or rotate credentials until evidence is captured
- **Destructive actions require explicit confirmation** — the agent will ask before any irreversible step
- **GDPR:** If personal data of EU users may be affected, the 72-hour notification clock may apply — see incident runbook § Breach notification
