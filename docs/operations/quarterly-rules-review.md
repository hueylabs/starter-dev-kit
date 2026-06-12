# Quarterly Rules & Security Review

> **Who this is for:** Engineering leads (periodic maintenance).  
> **What:** Checklist to keep rules, agents, CI, GDPR docs, and runbooks aligned with incidents, OWASP, and vendor drift.  
> **When:** Every **quarter** (Jan, Apr, Jul, Oct) — ~2 hours.  
> **Why:** Template governance decays without review; incidents and new integrations should update rules, not live only in Slack.

**Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

---

## 1. Cursor rules (`.cursor/rules/`)

- [ ] Review against current [OWASP Top 10](https://owasp.org/Top10/)
- [ ] Stack versions still accurate (SvelteKit, Kinde SDK, Drizzle, Neon)
- [ ] Any incidents since last review → encode new controls in `security-core.mdc` and the active stack profile
- [ ] Rule file sizes reasonable; split if any file exceeds ~200 lines of unique guidance
- [ ] `alwaysApply` still correct (only ethos + security global)
- [ ] Update [CHANGELOG.md](../../CHANGELOG.md) if rules changed materially

## 2. Agents (`.cursor/agents/`)

- [ ] Agent descriptions match Cursor agent picker format
- [ ] No contradictory patterns vs rules
- [ ] New recurring tasks → new agent or update existing
- [ ] Roll up [retro-and-rules-feedback.md](retro-and-rules-feedback.md) themes from the quarter — file kit PRs for top friction points

## 3. CI / GitHub

- [ ] Dependabot PRs reviewed or merged
- [ ] Secret scanning alerts cleared
- [ ] CodeQL alerts triaged
- [ ] CI secrets/vars still valid (Kinde test user, `TEST_DATABASE_URL`, `APP_DOMAIN`)

## 4. Third-party / GDPR

- [ ] [gdpr-lifecycle.md](../privacy/gdpr-lifecycle.md) data inventory current
- [ ] DPAs still in force for all processors
- [ ] New integrations added to inventory

## 5. Runbooks

- [ ] [incident-response.md](runbooks/incident-response.md) contacts table filled
- [ ] [disaster-recovery.md](runbooks/disaster-recovery.md) RTO/RPO still valid
- [ ] Tabletop exercise completed in last 6 months ([tabletop-exercise.md](./tabletop-exercise.md))

## Sign-off

| Reviewer | Date | Notes |
|----------|------|-------|
| | | |
