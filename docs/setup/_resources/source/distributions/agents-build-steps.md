# AGENTS.md steps 2–11 (BUILD plan mapping)

Use when writing `docs/setup/_artifacts/plans/<project-slug>-build-plan.md` after `build_ready`. Map each P0 feature to concrete tasks under these steps. Do **not** implement application feature code during kickoff.

| Step | Agent | Produces |
|------|--------|----------|
| 2 | **DB Architect** | Schema, migrations |
| 3 | **Secrets & Environment Guardian** | `.env.example` updates, validated env module |
| 4 | **Route Scaffolder** | Hardened routes (Zod, auth, rate limits) |
| 5 | **LLM Security Specialist** | Quota/guard patterns (if LLM in scope) |
| 6 | **Auth specialist** | Per `STACK.md`: Kinde, Clerk, or Supabase |
| 7 | **Rate Limiter** | Limiter wiring per `rate-limits.yaml` |
| 8 | **Input Validation Enforcer** | Zod at every boundary |
| 9 | **Row Level Security** | RLS policies + tests (multi-tenant) |
| 10 | **Test Writer** | Success + validation + auth failure paths |
| 11 | **Security Auditor** | Pre-merge findings; fix Critical/High |

Steps 0–1 (Project Kickoff, Threat Modeller) are completed during kickoff before this plan.

For each P0 in the BUILD plan include: tasks, target files, acceptance criteria, and link to `threat-models/<slug>.md`.
