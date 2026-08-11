# Cursor rules — index

**What:** AI coding standards in `.mdc` files. Cursor applies them automatically during chat and edits.

**Why:** So the AI follows security-first, complete implementations instead of improvising — without you repeating the same instructions every session.

**When to read this file:** When you wonder *which rule applies* or *why the AI blocked something*. Day-one builders can skip this — rules apply automatically; start at [STARTHERE.md](../../STARTHERE.md).

**Deep reference:** [README — Cursor Rules](../../README.md#cursor-rules--quick-reference) (summaries of every rule).

---

## How rules apply

| Type | When active | Examples |
|------|-------------|----------|
| **Always on** | Every chat | `builder-ethos`, `security-core`, `security`, `project-kickoff` |
| **Glob (contextual)** | When editing matching files | `typescript.mdc` on `.ts`, stack profile on `src/**` |
| **On demand** | When you or the AI invoke them | `release-checklist.mdc`, `project-scaffold.mdc` |

**Stack profile:** Read `docs/setup/_artifacts/STACK.md` → matching file in [`stacks/`](stacks/README.md) (default: `sveltekit-neon-kinde-do.mdc`).

**Code patterns:** [`_snippets.mdc`](_snippets.mdc) routes to profile snippets under `docs/setup/_resources/stack/snippets/`.

---

## Always-on rules

| Rule | What it does | When humans read it |
|------|--------------|---------------------|
| [`builder-ethos.mdc`](builder-ethos.mdc) | Completeness, search-before-build, confusion protocol, sprint phases | When the AI skips tests or guesses on architecture |
| [`security-core.mdc`](security-core.mdc) | Stack-agnostic security MUSTs (auth, validation, secrets, headers) | Before any security-sensitive feature |
| [`security.mdc`](security.mdc) | Index to core + active stack profile | When a rule cites `security.mdc §N` |
| [`project-kickoff.mdc`](project-kickoff.mdc) | Brief, decisions registry, BUILD gate | During kickoff and when scope changes |

---

## Context rules (by topic)

| Rule | Applies to | What it enforces |
|------|------------|------------------|
| [`typescript.mdc`](typescript.mdc) | TS/Svelte | Strict mode, types, async |
| [`sveltekit-patterns.mdc`](sveltekit-patterns.mdc) | `src/**` | Routes, actions, a11y |
| [`services-layer.mdc`](services-layer.mdc) | `src/**` | Routes → services → components |
| [`architecture.mdc`](architecture.mdc) | `src/**` | Layer table (summary) |
| [`database.mdc`](database.mdc) | `src/lib/server/**` | Queries, migrations |
| [`logging-errors.mdc`](logging-errors.mdc) | `src/**` | Structured logging, errors |
| [`api-envelope.mdc`](api-envelope.mdc) | `src/routes/api/**` | `{ data }` / `{ error }` shape |
| [`testing.mdc`](testing.mdc) | tests + `src/**` | 80% coverage, required scenarios |
| [`git-and-pr.mdc`](git-and-pr.mdc) | All | Conventional commits, PR checklist |
| [`performance-deps.mdc`](performance-deps.mdc) | TS/Svelte | Perf, dependencies |
| [`scaling.mdc`](scaling.mdc) | Server, infra | Statelessness, pooling, load tests |
| [`webhooks.mdc`](webhooks.mdc) | Webhook routes | Signature verify, idempotency |
| [`privacy.mdc`](privacy.mdc) | `src/**`, schema | PII, retention, export/delete |
| [`docs-style.mdc`](docs-style.mdc) | Docs, agents, commands | Plain-English what/why/when |
| [`llm.mdc`](llm.mdc) | LLM paths | Quotas, guards, streaming |
| [`staging-parity.mdc`](staging-parity.mdc) | CI/infra | Staging = prod security posture |
| [`coding-standards.mdc`](coding-standards.mdc) | TS/Svelte | Index → topic rules above |

---

## On-demand rules

| Rule | Invoke when |
|------|-------------|
| [`release-checklist.mdc`](release-checklist.mdc) | Pre-launch or production release |
| [`project-scaffold.mdc`](project-scaffold.mdc) | Bootstrapping folder structure |
| [`_snippets.mdc`](_snippets.mdc) | AI needs copy-paste auth/env/header patterns |

---

## Stack profiles (`stacks/`)

Vendor-specific implementation of security-core (auth SDK, rate limits, `$env`, hosting). See [`stacks/README.md`](stacks/README.md).

**Count:** 24 topic rules + stack profiles (not 24 total files — profiles are additional).

---

## Related

- [AGENTS.md](../../AGENTS.md) — specialized task helpers (you invoke on purpose)
- [`.cursor/agents/README.md`](../agents/README.md) — full agent catalog
- [docs/setup/_resources/source/guardrails.md](../../docs/setup/_resources/source/guardrails.md) — security rule IDs (`G-xxx`)
