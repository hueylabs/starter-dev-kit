# New feature (security-first BUILD)

**Who:** Developers implementing a P0 feature after kickoff is complete.

**What:** Runs the AGENTS.md steps 0–11 security-first workflow for one feature — threat model first, then schema, routes, auth, rate limits, tests, and pre-merge security review.

**When:** After `project-brief.md` is `active`, `kickoff-manifest.yaml` is `build_ready`, and a threat model exists for this feature.

**Why:** Skipping the ordered agent path is how auth gaps, missing validation, and untested error paths ship to production.

---

## Before you start — gate checks

1. Read `docs/setup/artifacts/project-brief/project-brief.md` — confirm this feature is in P0 scope.
2. Read `docs/setup/artifacts/kickoff-manifest.yaml` — confirm `status: build_ready`.
3. Confirm `docs/setup/artifacts/threat-models/<feature-slug>.md` exists and STRIDE table is complete.
4. Read `docs/setup/artifacts/STACK.md` for the active profile and auth provider.

If any gate fails, stop and resolve before BUILD. See [project-kickoff.mdc](../rules/project-kickoff.mdc).

---

## Execute steps 0–11 (in order)

Follow [AGENTS.md](../../AGENTS.md) — do not skip or reorder:

| Step | Agent | Produces |
|------|--------|----------|
| 1 | **Threat Modeller** | Update or confirm `docs/setup/artifacts/threat-models/<feature>.md` |
| 2 | **DB Architect** | Drizzle schema + migration files |
| 3 | **Secrets & Environment Guardian** | `.env.example` + validated env module |
| 4 | **Route Scaffolder** | Hardened routes/actions/API (Zod, auth, rate limits) |
| 5 | **LLM Security Specialist** | Only if feature uses OpenAI/Anthropic |
| 6 | **Auth specialist** | Per STACK.md — **Kinde**, **Clerk**, or **Supabase** auth agent |
| 7 | **Rate Limiter** | Wiring per `docs/setup/artifacts/rate-limits.yaml` |
| 8 | **Input Validation Enforcer** | Zod at every boundary |
| 9 | **Row Level Security** | Only if multi-tenant tables |
| 10 | **Test Writer** | Vitest + Playwright — success, validation, auth, error paths |
| 11 | **Security Auditor** | Findings report; fix Critical/High before merge |

Extended steps 12–17 (optional): see [.cursor/agents/README.md](../agents/README.md).

---

## Ask one question if blocked

If auth provider, tenancy, or schema shape is ambiguous, invoke the Confusion Protocol ([builder-ethos.mdc](../rules/builder-ethos.mdc) §3) — one question at a time.
