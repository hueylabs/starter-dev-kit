# Guardrail registry

Canonical map of security principles to brief sections, agents, rules, and CI. Kickoff skills and Cursor prompt must reference these IDs.

> **For humans:** Guardrails are the kit's **security rules** — what must never be skipped (server-side auth, validation at boundaries, no secrets in client code, etc.). Each rule has an ID like `G-AUTH-001` so you can trace it from the brief → agent → CI checklist. You rarely read this file end-to-end; open it when challenging a security decision, debugging a validator failure, or understanding why kickoff blocked `build_ready`.
>
> **When to read:** During kickoff if the AI flags a risky choice; before accepting a security trade-off in the brief §16 Risks registry.

**Setup root:** `docs/setup/` · **Living brief:** `docs/setup/_artifacts/project-brief/project-brief.md` · **Stack:** `docs/setup/_artifacts/STACK.md` (template: [`STACK.md.example`](../_resources/stack/STACK.md.example))

---

## Security Challenge Protocol (all skills + Cursor kickoff)

1. Detect risky choices against this registry and `security-core.mdc`.
2. Flag with severity: `critical` | `high` | `medium`.
3. Explain impact in plain language; offer safer alternatives; recommend default-safe path.
4. If user keeps risky path: log in brief Risks / `Q-xxx` / `D-xxx`, `kickoff-manifest.yaml` `security_flags`, owner + compensating controls.
5. **Hard-stop** (cannot proceed without fix or explicit acceptance): no server-side auth on protected actions; no validation at boundaries; no rate limits on public mutations; secrets in client scope; unsanitized user HTML; SQL string interpolation.

---

## Universal guardrails (stack-agnostic)

| ID | Principle | Brief section | Rule | Agent(s) | CI / PR |
|----|-----------|---------------|------|----------|---------|
| G-AUTH-001 | Server-side session verification on protected routes | §8 Roles, §7 FR auth | `security-core.mdc` §1 | Route Scaffolder, Security Auditor | PR checklist |
| G-AUTH-002 | Identity from verified token only — never user-supplied IDs alone | §8, §9 Data model | `security-core.mdc` §1–2 | Kinde / Clerk / Supabase auth agents (conditional), Security Auditor | E2E when auth vendor configured |
| G-AUTHZ-001 | Ownership check on every mutation | §8 Permissions matrix | `security-core.mdc` §2 | Route Scaffolder, Security Auditor | PR checklist |
| G-AUTHZ-002 | Admin role from verified token | §8 | `security-core.mdc` §2 | Auth specialist per STACK.md (conditional) | — |
| G-VAL-001 | Schema validation at every boundary | §7 FR, §6 Journeys | `security-core.mdc` §3 | Input Validation Enforcer | `pnpm check`, lint |
| G-DB-001 | Parameterised queries / ORM only | §9 Data model | `security-core.mdc` §4, `database.mdc` | DB Architect | — |
| G-DB-002 | Least-privilege DB user; migrations only | §9, §15 Environments | `security-core.mdc` §4 | DB Architect | Release checklist |
| G-SEC-001 | Public vs private env classification | §10 Integrations, §12 Security | `security-core.mdc` §5 | Secrets & Environment Guardian | Gitleaks, PR checklist |
| G-HEADERS-001 | CSP, HSTS, X-Frame-Options, etc. | §11 NFR, §15 | `security-core.mdc` §6 | Route Scaffolder | Staging header job when `APP_DOMAIN` set |
| G-XSS-001 | No unsanitized user HTML | §7, §12 | `security-core.mdc` §7 | Rich Text (if applicable) | — |
| G-CSRF-001 | Framework CSRF + Origin checks on cookie auth | §6 Journeys | `security-core.mdc` §8 | Route Scaffolder | — |
| G-RL-001 | Rate limit every public endpoint; shared store when scaled | §5 P0, §11 NFR | `security-core.mdc` §9 | Rate Limiter | `docs/setup/_artifacts/rate-limits.yaml` |
| G-RL-002 | Return 429 + Retry-After; never 401/403 for rate limits | — | `security-core.mdc` §9 | Rate Limiter | Tests |
| G-UPLOAD-001 | Magic bytes, size limits, separate origin for uploads | §7 FR | `security-core.mdc` §10 | Route Scaffolder | — |
| G-SUPPLY-001 | Dependency audit; reproducible installs | §17 Related docs | `security-core.mdc` §11 | Dependency Reviewer | CI supply-chain job |
| G-LOG-001 | No secrets in logs; auth events logged | §12, §14 Analytics | `security-core.mdc` §12 | Error Handler & Logger | — |
| G-STRIDE-001 | STRIDE threat model per P0 before BUILD | §5 Scope | `security-core.mdc` §13 | Threat Modeller | PR template, `check-security-docs-hint.sh` |
| G-TEST-001 | CI typecheck, lint, tests, audit | §4 Success metrics | `security-core.mdc` §14, `testing.mdc` | Test Writer | CI quality job |
| G-SHIP-001 | Pre-launch checklist + staging pentest | §16 Risks | `security-core.mdc` §15, `release-checklist.mdc` | Penetration Tester, Pre-Launch Tri-Audit | Release gates |
| G-LEGAL-001 | Privacy policy + terms exist, linked, resolve before launch | §12 Security, §17 Related docs | `release-checklist.mdc` § Legal & product readiness | Legal & Compliance Auditor, Pre-Launch Tri-Audit | Release checklist |
| G-LEGAL-002 | Age gate where audience may include minors | §3 Audience, §12 Security | `release-checklist.mdc` § Legal & product readiness | Legal & Compliance Auditor, Pre-Launch Tri-Audit | Release checklist; brief §16 if N/A |
| G-UGC-001 | Report/block mechanism on any user-generated content | §7 FR, §12 Security | `release-checklist.mdc` § Legal & product readiness | Legal & Compliance Auditor, Rich Text (conditional) | Release checklist |
| G-SCALE-001 | App tier stateless; shared state in external stores | §11 NFR | `scaling.mdc` §1 | Scaling Architect | PR checklist |
| G-SCALE-002 | Pooled DB connections; pool budget documented | §11 NFR, §15 | `scaling.mdc` §2 | DB Architect, Scaling Architect | Release checklist §4 |
| G-SCALE-003 | Load test before launch and stage transitions | §11 NFR | `scaling.mdc` §7 | Scaling Architect | Release checklist §4 |
| G-PRIV-001 | Classify PII at schema design; no PII in logs | §9 Data model, §12 Security | `privacy.mdc` §1–2 | Data Privacy & GDPR | PR checklist |
| G-PRIV-002 | Export and deletion paths for new PII stores | §9, §12 | `privacy.mdc` §4 | Data Privacy & GDPR | Release checklist |
| G-WEBHOOK-001 | Verify webhook signature before parsing body | §7 FR integrations | `webhooks.mdc` §1 | Route Scaffolder, Payments & Billing | PR checklist |
| G-WEBHOOK-002 | Idempotent webhook handlers; return 2xx on duplicate | §7 FR | `webhooks.mdc` §2–4 | Payments & Billing | Tests |
| G-PAY-001 | Server-side price validation; never trust client amounts | §7 FR billing | `webhooks.mdc`, Payments agent | Payments & Billing | Threat model |
| G-PAY-002 | PCI boundary — no card data in app; Stripe Checkout/Elements only | §7 FR, §12 | Payments agent | Payments & Billing | Release checklist |

---

## Profile-bound guardrails (implementation)

Resolved from `docs/setup/_artifacts/STACK.md` `profile` → `.cursor/rules/stacks/<profile>.mdc` (template: [`STACK.md.example`](../_resources/stack/STACK.md.example)).

| ID | Source | Agent routing (`STACK.md`) |
|----|--------|---------------------------|
| G-PROFILE-001 | Active stack profile `.mdc` | Auth, infra, ORM, `$env` patterns |
| G-RL-NUM | Numeric tiers in `docs/setup/_artifacts/rate-limits.yaml` | Rate Limiter |
| G-RLS-001 | Multi-tenant Postgres | Row Level Security (conditional) |
| G-LLM-001 | LLM in P0 scope | LLM Security Specialist (conditional) |

---

## Minimum Viable Evidence (MVE) — build_ready

All must pass before `kickoff-manifest.yaml` → `status: build_ready`:

1. `docs/setup/_artifacts/project-brief/project-brief.md` — `status: active`, sections 1–12 + 15–17 substantive
2. Every P0 slug has `docs/setup/_artifacts/threat-models/<slug>.md` with complete STRIDE table
3. `docs/setup/_artifacts/rate-limits.yaml` covers all public mutation endpoints in P0
4. `docs/setup/_artifacts/STACK.md` exists; `stack_profile` in brief matches `profile`
5. No unresolved `critical` security flags; `high` accepted only with owner + compensating controls
6. No `Q-xxx` with `Blocks: yes` without owner + target date

See [`kickoff-output-bundle.md`](kickoff-output-bundle.md) for manifest schema and file map.
