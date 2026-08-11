---
title: "[Project Name]"
status: draft          # draft | active | archived
version: "0.1.0"
owner: ""
last_updated: ""       # YYYY-MM-DD
stack_profile: ""      # e.g. sveltekit-neon-kinde-do — must match STACK.md profile
---

# Project brief: [Project Name]

> **Status**: Draft | Active | Archived  
> **Owner**:  
> **Last updated**:  
>
> **Living brief:** kickoff writes directly to **`docs/setup/_artifacts/project-brief/project-brief.md`** (no fill/move). Use [**Cursor kickoff**](../../code/cursor/cursor-kickoff.md), Claude skills, or [**Project Kickoff**](../../../../.cursor/agents/project-kickoff.md). Guardrails: [`guardrails.md`](../../_resources/source/guardrails.md). Example: [`example-team-tasks.md`](example-team-tasks.md).
>
> **Registry rule:** Do not add rows to **Decisions registry** until the team has confirmed them. Use **Open questions** for unresolved items. Never pre-fill example decisions in your real brief.

---

## Quick reference

<!-- One paragraph: what we are building, for whom, and the primary success metric. -->

**Elevator pitch**:

| Section | Anchor |
|---------|--------|
| [Decisions registry](#decisions-registry) | Binding once `status: active` |
| [Open questions](#open-questions) | Unresolved; `Blocks: yes` stops BUILD |
| [Scope & phasing](#5-scope--phasing-required) | P0/P1/P2 feature list |
| [Roles & permissions](#8-roles--permissions-matrix-required) | Auth/RBAC input |
| [Related documents](#17-related-documents-required) | STACK, threat models, ADRs |

---

## Decisions registry

<!-- Query with: "What is D-003?" or grep D-003. Move confirmed choices here from section footers. -->

| ID | Date | Area | Decision | Rationale | Alternatives rejected | Links |
|----|------|------|----------|-----------|----------------------|-------|
| | | | | | | |

---

## Assumptions registry

<!-- Valid until disproven or a date. Risk if wrong should be explicit. -->

| ID | Assumption | Valid until | Risk if wrong |
|----|------------|-------------|---------------|
| | | | |

---

## Open questions

<!-- Blocks: yes = invoke Confusion Protocol before BUILD on affected work. -->

| ID | Question | Blocks | Owner | Target date |
|----|----------|--------|-------|-------------|
| | | no | | |

---

## 1. Problem & context (Required)

<!-- Security-first (G-*): regulatory / data sensitivity — e.g. "Does this product handle PII, payments, or health data?" See skills/project-brief/section-interview.md §1. -->
<!-- Who has the pain, why now, business constraints, regulatory context. -->

### Decided in this section

<!-- Reference D-xxx once in Decisions registry -->

### Still open

<!-- Or link Q-xxx -->

---

## 2. Users & personas (Required)

<!-- Security-first (G-AUTH-001): trusted vs untrusted — e.g. "Can anonymous visitors submit data?" -->

| Persona | Description | Primary goals | Technical comfort |
|---------|-------------|---------------|-------------------|
| | | | |

### Decided in this section

### Still open

---

## 3. Goals & non-goals (Required)

<!-- Security-first: scope boundary — e.g. "What must v1 explicitly NOT do?" -->

### Goals

- 

### Non-goals (explicit out of scope)

- 

### Decided in this section

### Still open

---

## 4. Success metrics & acceptance criteria (Required)

<!-- Security-first (G-TEST-001): measurable security outcomes — e.g. "How will you verify auth and rate limits in v1?" -->

| Metric | Target | How measured |
|--------|--------|--------------|
| | | |

**Definition of done for v1:**

- [ ] 
- [ ] 

### Decided in this section

### Still open

---

## 5. Scope & phasing (Required)

<!-- Security-first (G-STRIDE-001): each P0 needs docs/setup/_artifacts/threat-models/<slug>.md before BUILD. -->

### MVP (v1 — P0)

| Feature | Priority | Notes | Decision IDs |
|---------|----------|-------|--------------|
| | P0 | | |

### Later (P1 / P2)

| Feature | Priority | Notes |
|---------|----------|-------|
| | P1 | |

### Decided in this section

### Still open

---

## 6. User journeys (Required)

<!-- Security-first (G-AUTH-*, G-VAL-001): failure modes — e.g. session expiry mid-flow. -->
<!-- 3–5 critical flows: happy path + key failure/edge cases. -->

### Journey: [Name]

1. 
2. 

**Failure modes:**

- 

### Decided in this section

### Still open

---

## 7. Functional requirements (Required)

<!-- Security-first (G-VAL-001, G-AUTHZ-001): which FRs modify another user's data? -->
<!-- Group by capability. Use FR-xxx IDs; link D-xxx where a decision governs behavior. -->

### Auth & identity

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | P0 | |

### Core product

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | P0 | |

### Admin & operations

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | | |

### Notifications (Optional)

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | | |

### Billing & payments (Optional)

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | | |

### LLM / AI (Optional)

| ID | Requirement | Priority | Decision IDs |
|----|-------------|----------|--------------|
| FR- | | | |

### Decided in this section

### Still open

---

## 8. Roles & permissions matrix (Required)

<!-- Security-first (G-AUTHZ-001): row per mutation class — e.g. "Can Member delete another Member's resource?" -->

| Action / resource | Anonymous | User | Admin | Notes |
|-------------------|-----------|------|-------|-------|
| | | | | |

### Decided in this section

### Still open

---

## 9. Conceptual data model (Required)

<!-- Security-first (G-DB-001, GDPR): entity ownership + retention per row. -->
<!-- Entities and relationships — not SQL. Retention and ownership matter for GDPR/threat models. -->

| Entity | Owner | Key fields | Retention |
|--------|-------|------------|-----------|
| | | | |

**Relationships:**

- 

### Decided in this section

### Still open

---

## 10. Integrations & third parties (Required)

<!-- Security-first (G-SEC-001): trust boundaries — what data leaves your app? -->

| System | Purpose | Data exchanged | Residency / DPA |
|--------|---------|----------------|-----------------|
| | | | |

### Decided in this section

### Still open

---

## 11. Non-functional requirements (Required)

<!-- Security-first (G-HEADERS-001): WCAG target, p95 latency, staging parity with production headers. -->

| Area | Requirement | Target |
|------|-------------|--------|
| Performance | | e.g. p95 < 300ms for dashboard |
| Accessibility | | e.g. WCAG 2.1 AA |
| Availability | | |
| Browsers | | |
| i18n / locales (Optional) | | |
| Offline (Optional) | | |

### Decided in this section

### Still open

---

## 12. Security & privacy — project level (Required)

<!-- Security-first (G-*): classify public / internal / PII / secret with handling rules. -->
<!-- Feature-level STRIDE lives in docs/setup/_artifacts/threat-models/. This section sets project-wide bar. -->

**Data classification:**

| Class | Examples | Handling |
|-------|----------|----------|
| Public | | |
| Internal | | |
| Confidential (PII) | | |
| Secret | | |

**Compliance:** GDPR / other: 

**Audit / logging expectations:**

- 

### Decided in this section

### Still open

---

## 13. UI/UX & brand (Optional)

- Design system / component library:
- Key screens:
- Content tone:
- Mobile vs desktop priority:

### Decided in this section

### Still open

---

## 14. Analytics & observability (Optional)

| Event / signal | Purpose | Tool |
|----------------|---------|------|
| | | |

**Alerting expectations:**

- 

### Decided in this section

### Still open

---

## 15. Environments & release (Required)

<!-- Security-first (G-HEADERS-001): staging must match production security posture. -->

| Environment | URL / branch | Notes |
|-------------|--------------|-------|
| Local | | |
| Staging | | Must match production security posture |
| Production | | |

**Release cadence:**

- 

### Decided in this section

### Still open

---

## 16. Risks, dependencies & milestones (Required)

<!-- Security-first (G-STRIDE-001): top security risks for v1; log accepted risks from Security Challenge Protocol. -->

| Risk / dependency | Impact | Mitigation | Owner |
|-------------------|--------|------------|-------|
| | | | |

**Milestones:**

| Date | Milestone |
|------|-----------|
| | |

### Decided in this section

### Still open

---

## 17. Related documents (Required)

<!-- Security-first: confirm paths under docs/setup/ — STACK, manifest, threat models per P0. -->

| Document | Path | Status |
|----------|------|--------|
| Stack profile | `docs/setup/_artifacts/STACK.md` | |
| Project brief (this file) | `docs/setup/_artifacts/project-brief/project-brief.md` | |
| Threat models | `docs/setup/_artifacts/threat-models/<feature>.md` | Per P0 feature before BUILD |
| ADRs | `docs/decisions/NNN-title.md` | As needed |
| GDPR lifecycle | `docs/privacy/gdpr-lifecycle.md` | |
| Incident response | `docs/operations/runbooks/incident-response.md` | |

---

## Activation checklist

Before setting frontmatter `status: active`:

- [ ] Required sections 1–12, 15–17 have substantive content (not placeholders)
- [ ] P0 features listed in [Scope & phasing](#5-scope--phasing-required)
- [ ] [Roles & permissions matrix](#8-roles--permissions-matrix-required) drafted
- [ ] No [Open questions](#open-questions) with `Blocks: yes` unless deferred with date and owner
- [ ] `docs/setup/_artifacts/STACK.md` exists and `stack_profile` in frontmatter matches
- [ ] Team reviewed **Decisions registry**

**Scaffold:** `pnpm buildproject` is allowed with brief `status: draft` **or** `active` plus `STACK.md`. You do not need `build_ready` to create the skeleton.

**After `status: active` (before feature BUILD):** run the guardrail validator (or complete the kickoff pipeline) so `docs/setup/_artifacts/kickoff-manifest.yaml` reaches `status: build_ready`. Order: brief **active** → threat models per P0 → manifest **build_ready** → implement protected features.

**Next step:** Per P0 feature, copy [`docs/setup/_artifacts/threat-models/_template.md`](../threat-models/_template.md) and run **Threat Modeller** ([`AGENTS.md`](../../../../AGENTS.md)).
