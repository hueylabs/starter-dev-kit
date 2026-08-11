# Security Challenge Protocol (kickoff distributions)

Standalone copy for Claude Code / ChatGPT kickoff — mirrors `docs/setup/_resources/source/guardrails.md` SCP and `security-core.mdc` hard stops. Prefer the full guardrails file in this knowledge pack when available.

## Protocol

1. Detect risky choices against the guardrail registry and security baseline.
2. Flag with severity: `critical` | `high` | `medium`.
3. Explain impact in plain language; offer safer alternatives; recommend the default-safe path.
4. If the user keeps a risky path: log in brief Risks / `Q-xxx` / `D-xxx`, `kickoff-manifest.yaml` `security_flags`, with **owner** + **compensating controls**.
5. **Hard-stop** (cannot proceed without fix or explicit acceptance):
   - No server-side auth on protected actions
   - No validation at boundaries
   - No rate limits on public mutations
   - Secrets in client/public env scope
   - Unsanitized user HTML
   - SQL string interpolation

## Baseline musts (summary)

- Auth: verify session server-side; identity from verified token only.
- Authz: ownership/permission checks on every mutation.
- Input: schema validation at every server boundary.
- DB: parameterised queries / ORM only; least-privilege DB user.
- Secrets: never in client bundles or git; validate env at startup.
- HTTP: CSP, HSTS, frame deny, nosniff, referrer, permissions-policy.
- XSS / CSRF: no raw user HTML; framework CSRF + Origin for cookie auth.
- Rate limits: public endpoints; 429 + Retry-After (never 401/403 for limits).
- Threat models: STRIDE per P0 before protected feature BUILD.

Full registry IDs: see `guardrails.md` in this pack.
