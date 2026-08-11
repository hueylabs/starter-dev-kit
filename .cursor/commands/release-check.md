# Release check

**Who:** Developer or release owner before merging a release PR or promoting to production.

**What:** Walks the pre-launch and production release gates — automated CI checks plus manual checkboxes.

**When:** Before every production release or major staging promotion. Also useful mid-sprint to see what's still open.

**Why:** CI catches dependency CVEs and type errors; manual gates catch threat models, headers, pentest, and legal readiness that automation cannot verify.

---

## Execute

1. Read [release-checklist.mdc](../rules/release-checklist.mdc) — work through every section.
2. Read [docs/operations/pr-security-gates.md](../../docs/operations/pr-security-gates.md) — confirm CI green and manual gates checked.
3. Confirm staging matches production security posture ([staging-parity.mdc](../rules/staging-parity.mdc)).
4. If this is a **first public launch**, confirm Pre-Launch Tri-Audit report exists at `docs/audits/pre-launch-YYYY-MM-DD.md` (or use `/pre-launch-audit` first).
5. Verify security headers on staging: https://securityheaders.com
6. Confirm no unresolved `Q-xxx` with `Blocks: yes` in the active brief.

---

## Output

Produce a short release readiness summary:

- **Ready / Not ready**
- Open Critical/High items (with owners)
- Links to audit/pentest reports
- Env vars or integrations added since last release (need rotation review?)

Do not merge if Critical security items remain open.
