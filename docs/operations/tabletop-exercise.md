# Security Tabletop Exercise

**Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

> **Purpose**: Walk through incident scenarios without production impact  
> **Cadence**: Every 6 months (see [incident-response.md](runbooks/incident-response.md))  
> **Duration**: 90 minutes  
> **Participants**: Engineering, product owner, optional legal/compliance

---

## Scenarios (pick 2 per session)

### A — Leaked `DATABASE_URL` in a public commit

1. How do we detect it? (GitHub secret scanning timeline)
2. First 5 minutes — what do we rotate first?
3. GDPR notification required?
4. Customer communication?

### B — Kinde auth bypass on one admin route

1. How do we confirm scope (one route vs all)?
2. Containment without taking production offline?
3. Evidence preservation for post-mortem?

### C — Neon branch accidentally pointed at production data from staging deploy

1. How do we detect misconfiguration?
2. Rollback vs forward fix?
3. Data integrity checks before resuming traffic?

### D — Dependabot critical on a transitive dependency

1. Patch timeline vs feature freeze?
2. Who approves emergency deploy to production?

---

## Exercise log

| Date | Scenarios | Gaps found | Actions |
|------|-----------|------------|---------|
| [DATE] | | | |

---

## After the exercise

- [ ] Update [incident-response.md](runbooks/incident-response.md) if playbooks were unclear
- [ ] Update `security-core.mdc` or the active stack profile if a control would have prevented the scenario
- [ ] Set calendar reminder for next session (+6 months)
