# 001. Use Kinde for authentication

**Status:** Accepted  
**Date:** 2026-03-15  
**Brief link:** D-001

> **Example ADR:** Reference profile `sveltekit-neon-kinde-do`. Your project may choose Clerk or Supabase — see [`docs/decisions/README.md`](README.md) and write your own ADR linked from brief `D-xxx`.

---

## Context

Team Tasks (example app) needs user sign-up, login, and role-based access for workspace admins vs members. Requirements from brief §8:

- Email/password and Google OAuth
- Server-side session verification on all protected routes
- Roles: `admin`, `member` for workspace-scoped permissions
- GDPR: EU users expected; auth provider must support DPA

Constraints:

- Stack profile: SvelteKit + Neon + Kinde + DigitalOcean (chosen at kickoff)
- No custom auth implementation — supply-chain and security review cost too high for MVP
- Must integrate with SvelteKit `hooks.server.ts` and server `load` functions

---

## Decision

**Use Kinde Auth** via `@kinde-oss/kinde-auth-sveltekit` — `sessionHooks` initialises the session
first in the `hooks.server.ts` handle sequence, and a `[...kindeAuth]/+server.ts` catch-all route
delegates to the SDK's `handleAuth` for login, register, logout, and callback.

Alternatives considered:

| Option | Pros | Cons | Why not |
|--------|------|------|---------|
| **Clerk** | Excellent DX, Next.js-first | Team chose SvelteKit reference profile; Clerk SvelteKit support less mature at kickoff | Profile mismatch |
| **Supabase Auth** | Auth + DB in one vendor | Brief chose Neon for Postgres; splitting auth/DB adds sync complexity | Neon + Kinde cleaner for this profile |
| **Roll your own** | Full control | OWASP auth pitfalls, session rotation, OAuth state — high risk for MVP | Violates G-AUTH-001 guardrail |
| **Kinde** ✓ | SvelteKit SDK, OAuth built-in, RBAC in dashboard, DPA available | Vendor lock-in, per-MAU pricing at scale | Best fit for profile and team size |

---

## Consequences

**Positive:**

- Server-side auth via SDK — satisfies G-AUTH-001 without custom JWT parsing
- Roles managed in Kinde dashboard — no role table sync for MVP
- OAuth `state` validated by SDK on callback

**Negative:**

- Kinde user ID required on all `users` table rows — migration if we ever switch providers
- Per-MAU cost at scale — revisit at 10k+ users (see brief §16 Risks)

**Follow-up:**

- [ ] Add `syncUserFromKinde()` on first login ([Kinde Auth Specialist](../../.cursor/agents/kinde-auth.md))
- [ ] Threat model: `docs/setup/_artifacts/threat-models/user-auth.md`
- [ ] Env vars in `.env.example`: `KINDE_*` (server-only — no `PUBLIC_KINDE_*`; see env.ts Zod schema)
- [ ] E2E: unauthenticated redirect, admin gate, OAuth callback

---

## Links

- Brief decision: D-001 in [example-team-tasks.md](../setup/_artifacts/project-brief/example-team-tasks.md)
- Stack: [sveltekit-neon-kinde-do profile](../setup/_resources/stack/profiles/sveltekit-neon-kinde-do.md)
- Agent: [Kinde Auth Specialist](../../.cursor/agents/kinde-auth.md)
