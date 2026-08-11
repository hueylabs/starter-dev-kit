---
title: "Teamboard — team task SaaS"
status: active
version: "0.1.0"
owner: "Product (example)"
last_updated: "2026-05-21"
stack_profile: "sveltekit-neon-kinde-do"
---

# Project brief: Teamboard

> **Example only** — illustrates a filled brief for a fictional team task board. Copy [`_template.md`](_template.md) for real projects; do not treat these decisions as binding outside this demo.

---

## Quick reference

**Elevator pitch:** Teamboard is a B2B web app where small teams (5–30 people) manage shared tasks on boards with lists and cards. v1 ships authenticated boards, assignments, and due dates—no billing, no mobile apps, no guest access.

| Section | Anchor |
|---------|--------|
| [Decisions registry](#decisions-registry) | 9 confirmed decisions |
| [Open questions](#open-questions) | 3 open (1 blocks invites) |
| [Scope & phasing](#5-scope--phasing) | P0: boards, cards, members |
| [Roles & permissions](#8-roles--permissions-matrix) | Owner / Member |

---

## Decisions registry

| ID | Date | Area | Decision | Rationale | Alternatives rejected | Links |
|----|------|------|----------|-----------|----------------------|-------|
| D-001 | 2026-05-10 | Auth | Kinde for authentication and org membership | Small team; no custom session store | Auth.js, Lucia | `STACK.md` |
| D-002 | 2026-05-10 | Tenancy | One workspace per Kinde organization | Matches Kinde org model; simple RLS | User-level multi-workspace | — |
| D-003 | 2026-05-12 | Data | All board data in Neon Postgres via Drizzle | Template default; relational fits boards | SQLite, Supabase-only | `STACK.md` |
| D-004 | 2026-05-12 | Scope | v1 is web-only; responsive layout, no native apps | Faster MVP | React Native shell | — |
| D-005 | 2026-05-14 | Billing | No payments in v1; manual sales for pilot customers | Billing is an ocean for MVP | Stripe from day one | — |
| D-006 | 2026-05-14 | Roles | Two roles: Workspace Owner, Member | Covers invite + admin; no custom RBAC engine | Fine-grained permissions | — |
| D-007 | 2026-05-15 | Notifications | Email only for invites and due-date reminders; no in-app notification center in v1 | Reduces UI scope | Real-time in-app feed | — |
| D-008 | 2026-05-16 | Privacy | EU users only for pilot; GDPR applies | Pilot customer base | Global day one | `docs/privacy/gdpr-lifecycle.md` |
| D-009 | 2026-05-18 | Deletion | Soft-delete cards 30 days, then hard-delete job | Recovery window for mistakes | Immediate hard delete | — |

---

## Assumptions registry

| ID | Assumption | Valid until | Risk if wrong |
|----|------------|-------------|---------------|
| A-001 | Pilot customers have ≤ 30 members per workspace | 2026-09-01 | Performance tuning for large boards |
| A-002 | Kinde org ID maps 1:1 to workspace row | Revisit if multi-workspace per org | Schema migration |
| A-003 | Users accept email invite flow (no magic-link-only) | Q-001 resolved | Onboarding friction |

---

## Open questions

| ID | Question | Blocks | Owner | Target date |
|----|----------|--------|-------|-------------|
| Q-001 | Invite flow: email link only, or also allow domain-auto-join for `@company.com`? | yes | Product | 2026-05-28 |
| Q-002 | Card descriptions: plain text only or markdown in v1? | no | Product | 2026-06-01 |
| Q-003 | Export: CSV export of board in v1 or defer to P1? | no | Product | 2026-06-15 |

---

## 1. Problem & context

Small product teams outgrow chat threads for task tracking but find Jira/Asana heavy. Teamboard targets 5–30 person teams that need shared kanban-style boards without enterprise overhead.

**Constraints:** EU pilot (GDPR), bootstrap budget, ship MVP in 8 weeks.

### Decided in this section

- D-008 (EU pilot)

### Still open

- —

---

## 2. Users & personas

| Persona | Description | Primary goals | Technical comfort |
|---------|-------------|---------------|-------------------|
| Workspace Owner | Founder or lead who sets up the workspace | Invite members, create boards, manage settings | Medium |
| Member | IC contributor | Move cards, assign self, set due dates | Medium |
| Anonymous | — | No access in v1 | — |

### Decided in this section

- D-006 (two roles)

### Still open

- —

---

## 3. Goals & non-goals

### Goals

- Replace spreadsheet + Slack task threads for pilot teams within 2 weeks of onboarding
- p95 board load < 500ms with 500 cards per workspace (see NFR)

### Non-goals (explicit out of scope)

- Billing, subscriptions, invoices (D-005)
- Native mobile apps (D-004)
- Guest/public board links
- Time tracking, Gantt, dependencies between cards

### Decided in this section

- D-004, D-005

### Still open

- —

---

## 4. Success metrics & acceptance criteria

| Metric | Target | How measured |
|--------|--------|--------------|
| Weekly active workspaces | 10 pilot workspaces by week 8 | Product analytics |
| Task completion rate | ≥ 60% of created cards reach Done within 14 days | DB aggregate |
| Invite acceptance | ≥ 70% of invites accepted within 7 days | Kinde + app logs |

**Definition of done for v1:**

- [ ] Owner can create workspace, board, lists, cards
- [ ] Member can be invited (per resolved Q-001), assign cards, set due dates
- [ ] Email reminder 24h before due date (D-007)
- [ ] Account deletion exports user data (GDPR)
- [ ] Threat models filed for boards, members, cards

### Decided in this section

- D-007

### Still open

- Q-001 blocks invite acceptance metric implementation

---

## 5. Scope & phasing

### MVP (v1 — P0)

| Feature | Priority | Notes | Decision IDs |
|---------|----------|-------|--------------|
| Kinde sign-in / sign-up | P0 | Org = workspace | D-001, D-002 |
| Workspace + board CRUD | P0 | Lists + cards | D-003 |
| Member invite | P0 | Blocked on Q-001 | D-006, D-007 |
| Card assignee + due date | P0 | | — |
| Due-date email reminder | P0 | Daily cron | D-007 |
| Soft-delete cards | P0 | 30-day retention | D-009 |

### Later (P1 / P2)

| Feature | Priority | Notes |
|---------|----------|-------|
| CSV export | P1 | Q-003 |
| Markdown descriptions | P1 | Q-002 |
| Stripe billing | P2 | D-005 |
| In-app notifications | P2 | D-007 |

### Decided in this section

- D-005, D-009

### Still open

- Q-003

---

## 6. User journeys

### Journey: Owner creates board and invites member

1. Owner signs in via Kinde, lands on empty workspace dashboard
2. Creates board "Sprint 1" with default lists To Do / Doing / Done
3. Sends invite email to member (flow TBD — Q-001)
4. Member accepts, sees board

**Failure modes:**

- Invite expired → resend from settings
- Member in wrong Kinde org → 403 with support message

### Journey: Member completes a card

1. Member opens board, drags card to Done
2. Optional: due date was set; reminder already sent if applicable

### Decided in this section

- D-007

### Still open

- Q-001 for invite sub-flow

---

## 7. Functional requirements

### Auth & identity

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR-001 | Sign-in/sign-up via Kinde | P0 | D-001 |
| FR-002 | Session verified server-side on every protected route | P0 | D-001 |

### Core product

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR-010 | CRUD boards, lists, cards within workspace | P0 | D-002, D-003 |
| FR-011 | Assign card to workspace member | P0 | D-006 |
| FR-012 | Set due date on card; optional email reminder | P0 | D-007 |
| FR-013 | Soft-delete card; purge after 30 days | P0 | D-009 |

### Admin & operations

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR-020 | Workspace Owner can remove members | P0 | D-006 |
| FR-021 | GDPR account deletion with data export | P0 | D-008 |

### Decided in this section

- See FR table

### Still open

- Q-002 (description format)

---

## 8. Roles & permissions matrix

| Action / resource | Anonymous | Member | Workspace Owner |
|-------------------|-----------|--------|-----------------|
| View board | — | Yes (own workspace) | Yes |
| Create/edit card | — | Yes | Yes |
| Create/delete board | — | No | Yes |
| Invite/remove member | — | No | Yes |
| Delete workspace | — | No | Yes |

### Decided in this section

- D-006

### Still open

- —

---

## 9. Conceptual data model

| Entity | Owner | Key fields | Retention |
|--------|-------|------------|-----------|
| Workspace | Org (Kinde org id) | name, kinde_org_id | Until deleted |
| Board | Workspace | title, sort order | With workspace |
| List | Board | title, position | With board |
| Card | Board | title, description, assignee_id, due_at, deleted_at | Soft-delete 30d (D-009) |
| Membership | Workspace | user_id, role | Until removed |

**Relationships:**

- Workspace 1—* Board 1—* List 1—* Card
- Workspace 1—* Membership *—1 User (Kinde)

### Decided in this section

- D-002, D-003, D-009

### Still open

- —

---

## 10. Integrations & third parties

| System | Purpose | Data exchanged | Residency / DPA |
|--------|---------|----------------|-----------------|
| Kinde | Auth, orgs, invites | PII, session | EU tenant (D-008) |
| Neon | App data | All workspace data | EU region |
| Resend | Transactional email | Email, name | DPA required |
| Sentry | Errors | Scrubbed PII | EU if available |

### Decided in this section

- D-001, D-008

### Still open

- —

---

## 11. Non-functional requirements

| Area | Requirement | Target |
|------|-------------|--------|
| Performance | Board page load | p95 < 500ms, 500 cards |
| Accessibility | WCAG 2.1 AA | Keyboard drag alternative for cards |
| Availability | Business hours support | 99.5% staging/prod |
| Browsers | Last 2 Chrome, Firefox, Safari, Edge | |

### Decided in this section

- D-004 (web responsive)

### Still open

- —

---

## 12. Security & privacy — project level

**Data classification:**

| Class | Examples | Handling |
|-------|----------|----------|
| Confidential (PII) | Email, name, assignee | Server-only; no client logs |
| Internal | Card titles, board structure | Auth + workspace scope |
| Public | Marketing site only | No app data |

**Compliance:** GDPR for EU pilot (D-008). DPAs: Kinde, Neon, Resend, Sentry.

**Audit / logging expectations:**

- Log member invite/remove and card delete with userId (hashed IP per template)

Feature STRIDE: `docs/setup/_artifacts/threat-models/` per board, members, cards before BUILD.

### Decided in this section

- D-008

### Still open

- —

---

## 13. UI/UX & brand

- Design system: template Svelte UI primitives
- Key screens: workspace dashboard, board view, settings (members, profile)
- Content tone: concise, professional
- Mobile: responsive; drag-and-drop degraded to move menu on small screens

### Decided in this section

- D-004

### Still open

- —

---

## 14. Analytics & observability

| Event / signal | Purpose | Tool |
|----------------|---------|------|
| `board.created` | Activation funnel | Plausible (no PII in URL) |
| `card.moved_to_done` | Success metric | App DB + optional Plausible |
| 5xx rate | Ops | Sentry |

### Decided in this section

- —

### Still open

- —

---

## 15. Environments & release

| Environment | URL / branch | Notes |
|-------------|--------------|-------|
| Local | localhost:5173 | `pnpm dev` + preflight |
| Staging | staging.teamboard.example | Parity with prod security |
| Production | app.teamboard.example | Manual promote from staging |

**Release cadence:** Weekly to staging; production after pilot sign-off.

### Decided in this section

- Template staging-parity applies

### Still open

- —

---

## 16. Risks, dependencies & milestones

| Risk / dependency | Impact | Mitigation | Owner |
|-------------------|--------|------------|-------|
| Q-001 unresolved | Delays invite FR | Time-box decision by 2026-05-28 | Product |
| Kinde org limits on pilot tier | Blocks onboarding | Confirm MAU with vendor | Eng |

**Milestones:**

| Date | Milestone |
|------|-----------|
| 2026-06-15 | Threat models + schema frozen |
| 2026-07-15 | Feature-complete on staging |
| 2026-08-01 | Pilot go-live |

### Decided in this section

- —

### Still open

- Q-001

---

## 17. Related documents

| Document | Path | Status |
|----------|------|--------|
| Stack profile | `STACK.md` | Active (example) |
| Project brief | `docs/setup/_artifacts/project-brief/project-brief.md` | This example |
| Threat models | `docs/setup/_artifacts/threat-models/boards.md` (planned) | Not started |
| ADRs | [`docs/decisions/001-kinde-auth.md`](../../../decisions/001-kinde-auth.md) | Example ADR for Kinde auth choice |
| GDPR lifecycle | `docs/privacy/gdpr-lifecycle.md` | Template copy |

---

## Activation checklist

- [x] Required sections filled (example)
- [x] P0 features listed
- [x] Permissions matrix drafted
- [ ] Q-001 resolved (`Blocks: yes`) — **example leaves open intentionally**
- [x] Decisions registry populated
- [ ] Real projects: set `status: active` only after Q-001-style blockers are closed or deferred

**Next step:** Resolve Q-001, then **Threat Modeller** for `boards`, `members`, `cards`.
