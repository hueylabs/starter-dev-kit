# Threat Model: User profile (example)

> **Example only** — checkboxes marked `[x]` match the template **golden-path** route; leave `[ ]` until your real profile feature implements them.

> **Status**: Accepted (example only — copy [`_template.md`](_template.md) for real features)  
> **Author**: Security scaffold  
> **Date**: 2026-05-19

## System Description

Authenticated users view and edit their display name and avatar URL. Data is stored in NeonDB and served only to the owning user.

## Actors

- **Anonymous visitor**: untrusted — no access to profile data
- **Authenticated user**: trusted for own profile only
- **Admin**: trusted for support actions (out of scope for this example)

## Assets at risk

- Display name, email (from Kinde), avatar URL — Confidential (PII)
- Session cookie — Secret

## Trust boundaries crossed

- Browser → SvelteKit server (form actions, cookies)
- Server → NeonDB (parameterised queries)
- Server → Kinde Auth (session verification)

## STRIDE analysis

| Threat | Category | Mitigation | Residual risk |
|--------|----------|------------|---------------|
| Attacker loads another user's profile by ID | Elevation of privilege | `requireAuth` + ownership check on `userId` | Low if enforced on every query |
| Tampered form fields change another user's row | Tampering | Zod validation + `WHERE user_id = $authenticatedId` | Low |
| Profile data leaked in API error messages | Information disclosure | Generic `fail()` messages; log details server-side only | Low |
| Mass profile enumeration | Denial of service | `apiLimiter` on mutation; rate limit reads if public | Medium without read limits |
| Session fixation / stolen cookie | Spoofing | Kinde-managed session; server-side `requireAuth` | Low (Kinde baseline) |
| User denies editing profile | Repudiation | Structured audit log on update (userId, timestamp) | Medium without audit table |

## Scaffold reference (this template)

`docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/src/routes/(app)/example/+page.server.ts` demonstrates `requireAuth`, `assertSameOrigin`, `apiLimiter`, and Zod on a mutation action. Copy those patterns into your profile routes; this example is not a full profile CRUD implementation.

For `assertSameOrigin` behavior when `Origin` is absent (same-origin form posts), see [`stacks/sveltekit-neon-kinde-do.mdc`](../../../../.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc) §8.

## Required security controls

- [x] Server-side `requireAuth` on load and actions — golden-path example route
- [ ] Zod schema for display name length and avatar URL format — add in your profile feature
- [ ] Ownership check: DB queries scoped to `user.id` from Kinde token
- [x] `assertSameOrigin` on mutation actions — golden-path `create` action (use on profile **update** in your app)
- [x] Rate limit on mutation — golden-path uses `apiLimiter` per user (not `contactLimiter`; contact forms use `contactLimiter` per `stacks/sveltekit-neon-kinde-do.mdc` §9)

## Accepted risks

| Risk | Justification | Review date |
|------|---------------|-------------|
| Avatar as client-rendered `<img src>` only | HTTPS URL validation; no server-side fetch of user URL | 2026-11-19 |
| Server-side avatar fetch (preview/resize) | **Not accepted** without SSRF controls (allowlist hosts, no private IPs) | N/A unless implemented |

## Open questions

- None for this example feature
