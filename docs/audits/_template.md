# Pre-Launch Tri-Audit Report: [Product / Scope]

> **Who this is for:** Pre-launch read-only review — invoke the **Pre-Launch Tri-Audit** agent on staging.  
> **What:** Combined report from three personas: RED-TEAM (security), LAWYER (compliance), COMPETITOR (product UX).  
> **When:** **First public launch** with staging deployed (default). Use pentest-only template instead if you need security-only.  
> **Why:** Catches exploit paths, legal gaps, and embarrassing UX before real users and rivals do.

### Tri-audit vs pentest-only

| Situation | Use this template | Use [pentest-reports/_template.md](../pentest-reports/_template.md) instead |
|-----------|-------------------|-------------------------------------------------------------------------------|
| First public launch (default) | Yes — full tri-audit | Only if filing RED-TEAM separately |
| Security-only review | No | Yes — **Penetration Tester** agent |
| Major release (not first launch) | Optional | Often sufficient |

**Setup:** [docs/setup/README.md](../setup/README.md) · **Gates:** [pr-security-gates.md](../operations/pr-security-gates.md) · [release-checklist.mdc](../../.cursor/rules/release-checklist.mdc) §2b

> **Status**: Draft | Remediated | Accepted with residual risk  
> **Author**:  
> **Date**:  
> **Target**: `https://staging.<APP_DOMAIN>` and/or `[repo paths]`  
> **Authorization**: Read-only recon confirmed — no destructive tests, no cost-incurring API calls  
>
> Fill in this template, save to `docs/audits/pre-launch-YYYY-MM-DD.md`. Use the **Pre-Launch Tri-Audit** agent.

## Executive summary

<!-- Combined risk across all three personas; top 3 fix-before-launch items -->

**Overall launch readiness**: Block / At risk / Acceptable with fixes / Clean

### Cross-persona summary

| Persona | Critical | High | Medium | Low | Info |
|---------|----------|------|--------|-----|------|
| RED-TEAM (Hacker) | | | | | |
| LAWYER (Compliance) | | | | | |
| COMPETITOR (Product) | | | | | |

### Top 3 fix before launch

1.
2.
3.

---

## 1. RED-TEAM — Penetration Tester (read-only)

**Agent**: Penetration Tester (scoped read-only)  
**Report detail**: See also `docs/pentest-reports/<scope>-YYYY-MM-DD.md` if filed separately

### Scope notes

- Static recon and code review by default
- Dynamic PoCs on staging **only** if URL authorized and minimal safe requests
- **Additional check**: public storage bucket / object-store ACL exposure (S3, R2, DO Spaces, Vercel Blob public URLs)

### Findings summary

| Severity | Count |
|----------|-------|
| Critical | |
| High | |
| Medium | |
| Low | |
| Informational | |

### Findings

<!-- Use Penetration Tester finding format: Location, Vulnerability, Exploit steps, Fix, Verification -->

### Clean areas

---

## 2. LAWYER — Legal & Compliance Auditor

**Agent**: Legal & Compliance Auditor  
**Disclaimer**: Not legal advice

### Findings summary

| Severity | Count |
|----------|-------|
| Critical | |
| High | |
| Medium | |
| Low | |
| Informational | |

### Findings

<!-- Use Legal & Compliance finding format: Location, Gap, Exposure, Fix, Verification, Guardrail -->

### Clean areas

### Accepted risks (brief §16)

| ID | Risk | Owner |
|----|------|-------|
| | | |

---

## 3. COMPETITOR — Competitor Critic

**Agent**: Competitor Critic

### Top 5 screenshots a rival would post

| Rank | Screenshot moment | Route | Fix effort |
|------|-------------------|-------|------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

### Detailed top 5

<!-- Full finding format: Screenshot moment, Location, Dunk caption, Why it hurts, Fix, Fix effort -->

### Backlog

<!-- Broken flows, monetization, polish, half-built -->

### Clean areas

---

## Residual risk and follow-up

- [ ] Critical/High RED-TEAM findings remediated or accepted in writing
- [ ] Critical/High LAWYER findings reviewed by counsel or remediated
- [ ] Top 5 COMPETITOR items fixed or accepted for launch
- [ ] **Security Auditor** re-check on security remediation PR
- [ ] **Test Writer** regression tests for Critical/High exploit paths
- [ ] **Data Privacy & GDPR** / **Email** — implement compliance gaps
- [ ] Release checklist § Legal & product readiness complete
- [ ] OWASP ZAP baseline on staging (`security-core.mdc` §14) if not already run
- [ ] securityheaders.com verified on staging
