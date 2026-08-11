# Pre-launch audit

**Who:** Team lead or developer before first public launch or a major release.

**What:** Invokes the **Pre-Launch Tri-Audit** agent — read-only RED-TEAM + LAWYER + COMPETITOR review — and writes a combined report.

**When:** Staging is deployed with production-equivalent security posture. Default launch gate per [release-checklist.mdc](../rules/release-checklist.mdc).

**Why:** Catching exploit paths, legal gaps, and embarrassing UX before launch is cheaper than crisis response after.

---

## Quick path

1. Open the **Pre-Launch Tri-Audit** agent ([pre-launch-tri-audit.md](../agents/pre-launch-tri-audit.md)).
2. Confirm scope: repo paths, staging URL, whether dynamic testing on staging is allowed.
3. Run all three personas in order (RED-TEAM → LAWYER → COMPETITOR).
4. Save the report:

```bash
cp docs/audits/_template.md docs/audits/pre-launch-$(date +%Y-%m-%d).md
```

5. Remediate all **Critical** and **High** findings before launch.
6. Re-run **Security Auditor** + **Test Writer** on fixes.

---

## Security-only alternative

If you need penetration testing only (no legal/competitor review), use **Penetration Tester** and file `docs/pentest-reports/<scope>-YYYY-MM-DD.md`.

See [docs/operations/pr-security-gates.md](../../docs/operations/pr-security-gates.md) for the full release gate checklist.
