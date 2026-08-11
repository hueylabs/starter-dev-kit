# Incident Response Runbook

> **Who this is for:** On-call engineers during an **active security incident** — not day-one setup.  
> **What:** Step-by-step playbook — detect, contain, eradicate, recover, GDPR notification, post-mortem.  
> **When:** Open when an incident is confirmed; review annually and after every real incident.  
> **Why:** First 30 minutes matter — predefined steps reduce panic and missed containment.

> **Reference profile:** Kinde, Neon, DigitalOcean, Upstash names below — substitute per [`docs/setup/_artifacts/STACK.md`](../../setup/_artifacts/STACK.md). **Fill §7 contacts before launch.**

> **Cursor assist:** During an active incident, open **Incident Responder** agent or type `/incident` — it drives this runbook step-by-step without skipping evidence capture.

**Ops index:** [operations/README.md](../README.md) · **New project:** [setup/README.md](../../setup/README.md).

---

## QUICK REFERENCE — First 30 Minutes

```
1. DETECT   → Confirm it's a real incident (not a false alarm)
2. CONTAIN  → Stop the bleeding (rotate secrets, block IPs, disable accounts)
3. ASSESS   → Understand scope (what data, how many users, how long)
4. NOTIFY   → Internal team, then legal/regulatory if required
5. ERADICATE → Remove the cause
6. RECOVER  → Restore normal service
7. DOCUMENT → Write the post-mortem
```

---

## 1. SEVERITY LEVELS

| Level | Definition | Response time | Examples |
|-------|-----------|--------------|---------|
| **P0 — Critical** | Active breach, data exfiltration, full system compromise | Immediate — drop everything | DB dump in progress, credentials leaked publicly, ransomware |
| **P1 — High** | Confirmed vulnerability being exploited, auth bypass, PII exposure | Within 1 hour | SQL injection confirmed, JWT forgery, mass account takeover |
| **P2 — Medium** | Vulnerability confirmed but not yet exploited, limited exposure | Within 4 hours | Secret found in commit history, single account compromised |
| **P3 — Low** | Potential vulnerability, no confirmed exploitation | Within 24 hours | Dependabot critical alert, misconfigured header |

---

## 2. DETECTION SOURCES

Know where alerts come from so you can act fast:

| Source | What it detects | Where to check |
|--------|----------------|----------------|
| Sentry | Runtime errors, unusual error spikes | sentry.io dashboard |
| GitHub Secret Scanning | Secrets committed to repo | GitHub → Security tab |
| Dependabot | Vulnerable dependencies | GitHub → Security tab |
| DigitalOcean monitoring | Unusual traffic, CPU/memory spikes | DO console → Monitoring |
| Kinde | Auth anomalies, impossible logins | Kinde dashboard |
| User reports | Suspicious account activity | Support inbox |

---

## 3. CONTAINMENT PLAYBOOKS

### 3a. Leaked Secret / Credential

**Symptoms**: Secret found in git history, logs, error message, or reported externally.

```
IMMEDIATE (< 5 minutes):
[ ] Rotate the secret NOW — do not investigate first, rotate first
    - DigitalOcean API token: DO console → API → Regenerate
    - NeonDB password: Neon console → Branches → Reset password
    - Kinde secret: Kinde dashboard → Applications → Rotate
    - Any other secret: rotate at the source service
[ ] Update the secret in DigitalOcean App Platform environment variables
[ ] Redeploy the application to pick up new secrets
[ ] Revoke the old secret at the source (confirm it's invalidated, not just rotated)

WITHIN 1 HOUR:
[ ] Search git history **without putting the secret in the command line**:
    - Prefer GitHub → Security → Secret scanning alerts (commit + branch)
    - Or run gitleaks locally: `gitleaks detect --source . --config .gitleaks.toml` (CI runs the same on every PR)
    - Or `git log -S'<hash-of-secret>' --all` where the hash is SHA-256 of the value — never grep the literal secret
[ ] Do not paste secrets into Slack, tickets, email, or terminal output shared in screen recordings
[ ] If in git history: use git-filter-repo to purge (requires force-push to all branches — coordinate with team)
[ ] Check if the secret was used maliciously: review service logs for the window of exposure
[ ] If third-party service secret (Stripe, Sendgrid, etc.): check their audit logs

DOCUMENT:
[ ] Which secret, which service
[ ] Time of exposure (when committed) to time of rotation
[ ] Evidence of exploitation (yes/no)
```

### 3b. Compromised User Account

**Symptoms**: User reports unauthorised access, anomalous login detected.

```
IMMEDIATE:
[ ] Revoke all sessions for the affected user:
    - Kinde dashboard → Users → select user → revoke sessions (fastest)
    - Or Kinde Management API per https://docs.kinde.com/kinde-apis/management/
      (use the **Kinde user ID** from `getUser()`, not an internal DB id unless they match)
[ ] Lock or suspend the account in Kinde if breach is confirmed
[ ] Identify what data the account had access to

WITHIN 1 HOUR:
[ ] Review audit logs for actions taken during the compromised window
[ ] Determine if attacker accessed other users' data (if so, escalate to P0)
[ ] Notify the affected user via email (see Section 5 — Communication)
[ ] Check for lateral movement: did the attacker attempt to access admin routes?

IF ADMIN ACCOUNT COMPROMISED:
[ ] Treat as P0 immediately
[ ] Rotate ALL secrets (attacker may have accessed env vars)
[ ] Review all DB changes in the compromised window
[ ] Notify all users (see GDPR notification requirements in Section 5)
```

### 3c. SQL Injection / Data Breach

**Symptoms**: Evidence of unauthorised DB queries, data appearing externally, anomalous DB load.

```
IMMEDIATE:
[ ] Enable NeonDB connection IP allowlist — restrict to App Platform IPs only
[ ] Scale down app to zero instances if active exfiltration is suspected
    (DO App Platform → scale to 0 — this stops traffic immediately)
[ ] Take a DB snapshot NOW (before any cleanup) for forensics

WITHIN 30 MINUTES:
[ ] Review NeonDB query logs for the last 24 hours
[ ] Identify what tables/rows were accessed
[ ] Determine number of affected users
[ ] Preserve all logs (DO not rotate or delete until post-mortem is complete)

WITHIN 1 HOUR:
[ ] Identify the vulnerable code path
[ ] Deploy a hotfix or disable the affected feature
[ ] Begin GDPR notification assessment (see Section 5)
```

### 3d. Denial of Service / Abuse

**Symptoms**: Unusual traffic spike, rate limits being hit, service degradation.

```
IMMEDIATE:
[ ] Check Upstash rate limit metrics — identify which endpoints are being hit
[ ] Enable DigitalOcean Cloud Firewall to block offending IPs
[ ] Temporarily tighten rate limits if under active attack

WITHIN 1 HOUR:
[ ] Determine if it's a DDoS or targeted abuse
[ ] Enable DigitalOcean DDoS protection if not already active
[ ] Review whether legitimate users are affected (adjust rate limits accordingly)
[ ] If targeted scraping: implement bot detection (Cloudflare or DO-level)
```

---

## 4. ERADICATION & RECOVERY

Once contained, before restoring normal service:

- [ ] Root cause identified and documented
- [ ] Vulnerable code removed or patched
- [ ] Patch deployed to staging and tested
- [ ] Security scan run against staging (OWASP ZAP or manual)
- [ ] All rotated secrets confirmed working in staging
- [ ] Monitoring confirms no ongoing malicious activity
- [ ] Deploy to production
- [ ] Monitor closely for 24 hours post-recovery

---

## 5. NOTIFICATION REQUIREMENTS

### Internal
- Notify the full team immediately for P0/P1
- Engineering lead owns communication for P2/P3

### GDPR — Regulatory (72-hour rule)
GDPR Article 33 requires notifying your supervisory authority **within 72 hours** of becoming aware of a personal data breach if it poses a risk to individuals.

**UK**: Information Commissioner's Office (ICO) — https://ico.org.uk/report-a-breach  
**EU**: Your lead supervisory authority (depends on your establishment)

You must notify if the breach is likely to result in:
- Risk to rights and freedoms of individuals
- Discrimination, financial loss, reputational damage, loss of confidentiality

**Assessment checklist**:
- [ ] Was personal data accessed or exfiltrated? (yes → likely notifiable)
- [ ] How many individuals affected?
- [ ] What categories of data? (special category data = always notify)
- [ ] Is there ongoing risk to individuals?

If in doubt, notify. The ICO views proactive notification favourably.

### User notification (GDPR Article 34)
Notify affected users "without undue delay" if the breach is likely to result in a high risk to their rights and freedoms.

**User notification email must include**:
- Nature of the breach (in plain language)
- Categories of data involved
- Likely consequences
- Steps you are taking
- Steps they should take (e.g. change passwords on other services)
- Contact point for questions

---

## 6. POST-MORTEM TEMPLATE

Complete within 5 business days of incident resolution.

```markdown
# Post-Mortem: [Incident Title]

**Date of incident**: 
**Date of detection**: 
**Date of resolution**: 
**Severity**: P0 / P1 / P2 / P3
**Author**: 

## Summary
[2-3 sentence plain-English description of what happened]

## Timeline
| Time (UTC) | Event |
|-----------|-------|
| | Incident began |
| | Detected |
| | Contained |
| | Resolved |

## Root Cause
[What was the underlying technical cause?]

## Impact
- Users affected: 
- Data categories exposed: 
- Duration of exposure: 
- Regulatory notification required: Yes / No

## What Went Well
[Things that helped contain or resolve the incident quickly]

## What Went Wrong
[Things that slowed response or made the incident worse]

## Action Items
| Action | Owner | Due date | Status |
|--------|-------|---------|--------|
| | | | |

## Lessons Learned
[What would prevent this class of incident in future?]
```

---

## 7. KEY CONTACTS & RESOURCES

| Role | Contact |
|------|---------|
| Engineering lead | [name / email / phone] |
| Legal / DPO | [name / email] |
| DigitalOcean support | https://cloud.digitalocean.com/support |
| Kinde support | https://kinde.com/support |
| Neon support | https://neon.tech/docs/introduction/support |
| ICO breach reporting | https://ico.org.uk/report-a-breach |

> **Keep this document updated.** An outdated runbook is worse than no runbook — it gives false confidence.
