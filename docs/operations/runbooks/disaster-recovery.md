# Disaster Recovery Runbook

> **Who this is for:** On-call engineers restoring service after a **catastrophic failure** (region outage, DB corruption, bad deploy).  
> **What:** Recovery steps for database, app, auth, and DNS — with RTO/RPO targets.  
> **When:** During total outage or data loss; proactively verify Neon PITR and restore tests **before launch**.  
> **Why:** **RTO** = how fast you must restore; **RPO** = how much data loss is acceptable — define these before you need them.

> **Reference profile:** Neon, DigitalOcean, Kinde steps below — substitute per [`docs/setup/_artifacts/STACK.md`](../../setup/_artifacts/STACK.md).  
> **Breach vs outage?** Secret compromise → [incident-response.md](incident-response.md) §3a; region outage → this runbook.

> **Cursor assist:** Open **Incident Responder** agent or `/incident` — it routes between incident-response and this runbook based on severity.

**Ops index:** [operations/README.md](../README.md) · **New project:** [setup/README.md](../../setup/README.md).

---

## Recovery objectives

| Metric | Target |
|--------|--------|
| RTO (Recovery Time Objective) | 4 hours |
| RPO (Recovery Point Objective) | 1 hour (Neon PITR) |

---

## 1. Assess scope

- [ ] What failed? (App Platform, Neon, Kinde, DNS, third-party)
- [ ] Is production data intact? Check Neon console and latest backup/PITR window
- [ ] Are secrets compromised? If yes → [incident-response.md](./incident-response.md) §3a first

---

## 2. Database recovery (Neon)

1. Neon console → project → **Branches** → production branch
2. **Restore** → point-in-time before incident (note timestamp UTC)
3. Update `DATABASE_URL` in DigitalOcean if connection string changes
4. Verify schema version matches latest applied migration
5. Run smoke query: `SELECT 1` from app health check

---

## 3. Application recovery (DigitalOcean App Platform)

1. DO console → App → **Activity** → redeploy last known good deployment
2. If deploy broken: rollback to previous deployment image
3. If app spec corrupted: restore from IaC / saved `app.yaml` in repo
4. Confirm `NODE_ENV=production`, all env vars present (match `.env.example` keys). Never use `DATABASE_SERVICE_URL` in request handlers — migrations/admin only.

---

## 4. Auth recovery (Kinde)

1. Verify Kinde application status and callback URLs still match production domain
2. If Kinde compromised: rotate client secret, review audit log, force logout all sessions if available

---

## 5. DNS and TLS

1. Confirm DNS points to correct DO app URL
2. Verify TLS certificate valid (Let's Encrypt via DO)
3. Run security header check: https://securityheaders.com

---

## 6. Validation before traffic

- [ ] Health endpoint returns 200
- [ ] Sign-in / sign-out flow works
- [ ] Core user journey on production (not staging)
- [ ] Sentry receiving events; no error spike
- [ ] Migrations consistent with restored DB branch

---

## 7. Communication

- Status page or customer email if downtime exceeded SLA
- Internal post-incident: link to [incident-response.md](./incident-response.md) post-mortem template

---

## 8. Post-recovery

- [ ] Document root cause and timeline
- [ ] Update threat model if new risk identified
- [ ] Schedule DR tabletop within 90 days if this was first real event
