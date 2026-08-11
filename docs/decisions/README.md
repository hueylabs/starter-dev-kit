# Architecture Decision Records (ADRs)

> **What:** Immutable records of significant **technical** choices — why you picked an auth provider, database shape, or deployment pattern.  
> **Why:** Future you (and the AI) need context beyond the brief's one-line `D-xxx` rows.  
> **When:** Write an ADR when a choice is hard to reverse, affects security, or will confuse the next developer.

**Relationship to the brief:** Brief **Decisions registry** (`D-xxx`) = product-level index. ADR = technical deep-dive linked from the **Links** column.

**Docs index:** [docs/README.md](../README.md) · **Kickoff:** [setup/README.md](../setup/README.md#step-4-plan-your-app-kickoff)

---

## When to write an ADR

- Choosing auth provider, tenancy model, or payment processor
- Database schema shape that would need a migration to change
- Replacing a core library (ORM, hosting, queue)
- Security architecture (session storage, RLS strategy, API auth mode)
- Anything you'd regret not documenting in six months

Skip ADRs for routine feature work covered by threat models and PR descriptions.

---

## Minimal ADR skeleton

File naming: `docs/decisions/NNN-short-title.md` (e.g. `001-kinde-auth.md`)

```markdown
# NNN. Title

**Status:** Proposed | Accepted | Superseded  
**Date:** YYYY-MM-DD  
**Brief link:** D-xxx

## Context

What problem are we solving? What constraints exist?

## Decision

What we chose and why (including alternatives considered).

## Consequences

Positive, negative, and follow-up work.
```

Full template: **Documentation Writer** agent ([`.cursor/agents/docs-writer.md`](../../.cursor/agents/docs-writer.md) §3).

**Worked example:** [`001-kinde-auth.md`](001-kinde-auth.md) (reference profile `sveltekit-neon-kinde-do`).

---

## Status

- **Proposed** — under discussion
- **Accepted** — binding; supersede only with a new ADR
- **Superseded** — replaced by a later ADR; keep file for history
