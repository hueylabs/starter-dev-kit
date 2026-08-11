# PR and release security gates

**Who this is for:** Developers and leads reviewing pull requests. **Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

What this template enforces automatically vs what your team must check manually.

## Automated in CI (consumer app with `package.json`)

| Gate | Mechanism |
|------|-----------|
| Typecheck, lint, tests, coverage | `quality` job in `.github/workflows/ci.yml` |
| `pnpm audit` high/critical | Same job |
| Supply chain (Socket Firewall, OSV, Socket CLI, approve-builds sync) | `supply-chain` job |
| Staging security headers (PR) | `security-scan` job when `APP_DOMAIN` is set |
| ZAP baseline, E2E on staging | `main` push when `APP_DOMAIN` is set |

CI **cannot** verify that a human filed a threat model or ran a staging pentest — only that code and dependencies meet technical bars.

## Manual gates (PR template + review)

| Gate | Where | CI |
|------|-------|-----|
| Threat model filed or N/A | [`.github/pull_request_template.md`](../../.github/pull_request_template.md) | Checkbox only |
| Pre-Launch Tri-Audit report (default pre-launch) | PR template + [`release-checklist.mdc`](../../.cursor/rules/release-checklist.mdc) §2b + [`docs/audits/_template.md`](../audits/_template.md) | Checkbox only |
| Pentest report (security-only alternative / major release) | PR template + [`release-checklist.mdc`](../../.cursor/rules/release-checklist.mdc) §2 | Checkbox only |
| Giskard / LLM red-team evals | [`llm.mdc`](../../.cursor/rules/llm.mdc), README | Manual pre-release |
| `securityheaders.com` review | Release checklist | Partial (header curl on PR) |

**Enforcement options for teams:**

1. **Branch protection** — require PR template checklist completion via review (Security Auditor agent).
2. **CODEOWNERS** — require `@your-org/security` on `docs/setup/_artifacts/threat-models/` and security-sensitive paths (see [`.github/CODEOWNERS`](../../.github/CODEOWNERS)).
3. **Optional CI hint** — run [`scripts/ci/check-security-docs-hint.sh`](../../scripts/ci/check-security-docs-hint.sh) on PRs; fails when `STRICT_SECURITY_DOCS=1` and security-sensitive paths change without a threat-model doc or explicit N/A in the PR body.

Pre-Launch Tri-Audit and pentest are intentionally **post-merge on staging** (see [AGENTS.md](../../AGENTS.md#pre-release-staging-deployed)). Do not block every PR on a tri-audit or pentest report.

## Pentest vs dev preflight

| When | Tool |
|------|------|
| Every `pnpm dev` | Dev security preflight ([`dev-security-preflight.md`](../setup/_resources/guides/dev-security-preflight.md)) |
| Before production / major release (default) | **Pre-Launch Tri-Audit** agent on staging + `docs/audits/pre-launch-YYYY-MM-DD.md` |
| Security-only alternative | **Penetration Tester** agent on staging + `docs/pentest-reports/<scope>-YYYY-MM-DD.md` |

Preflight does not replace staging tri-audit or pentest.
