# Retro and rules feedback loop

**Who:** Developer or team lead after a feature ships, a sprint closes, or a significant incident resolves.

**What:** A lightweight REFLECT process — capture lessons and route improvements into rules, agents, guardrails, or ADRs.

**When:** After each P0 feature merge, sprint retro, or post-incident review. Takes 15–30 minutes. Feeds the quarterly rules review.

**Why:** The starter kit improves when real friction becomes encoded guidance. Without REFLECT, the same mistakes repeat and docs drift from how you actually work.

---

## Relationship to other docs

| Doc | Role |
|-----|------|
| [builder-ethos.mdc](../../.cursor/rules/builder-ethos.mdc) § REFLECT | Mandates the phase after SHIP |
| [quarterly-rules-review.md](quarterly-rules-review.md) | Aggregates retro outcomes each quarter |
| [guardrails.md](../setup/_resources/source/guardrails.md) | Destination for new G-* security guardrails |
| [docs/decisions/README.md](../decisions/README.md) | Destination for architectural ADRs |

**Quick invoke:** `/retro` in Cursor chat.

---

## The four questions (15–30 min)

Answer honestly — blameless, specific, actionable.

### 1. What went well?

Patterns to keep, promote, or document so others reuse them.

- Example: "Threat model before schema caught IDOR on board delete."
- **Route:** Add to agent workflow notes or a snippet if reusable.

### 2. What took longer than expected?

Root cause, not symptoms.

- Example: "Spent 2 hours on Clerk middleware matcher — glob docs were unclear."
- **Route:** Fix the doc, add a guardrail, or open a kit PR.

### 3. What would we do differently?

Concrete changes for next feature — not vague "communicate better."

- Example: "Run Rate Limiter agent before Route Scaffolder so limits are in the first PR."

### 4. Patterns worth encoding?

Did something come up twice? Should it become a rule?

| Signal | Destination |
|--------|-------------|
| Security MUST repeated in review | New row in `guardrails.md` + rule in `security-core.mdc` or topic rule |
| Agent missed a step | Update `.cursor/agents/<agent>.md` |
| Doc was wrong or missing | Fix canonical doc; update command pointer if any |
| Architectural choice hard to reverse | ADR in `docs/decisions/NNN-title.md` |
| Process friction | Update `AGENTS.md` workflow or add `/command` |

---

## Output template

Copy into PR description, team wiki, or incident post-mortem:

```markdown
## Retro — YYYY-MM-DD — [feature/sprint name]

### Keep
1.
2.

### Change
1.
2.

### Kit improvements filed
| Item | Type | Owner | PR/link |
|------|------|-------|---------|
| | rule / agent / doc / ADR | | |

### Deferred (with owner + date)
-
```

---

## When to skip

- Trivial typo fixes or dependency bumps — REFLECT is for meaningful work
- Mid-feature — wait until SHIP (merged and deployed or ready to deploy)

---

## Quarterly rollup

At quarter end, [quarterly-rules-review.md](quarterly-rules-review.md) should include:

- Retro themes from the quarter (top 3 recurring friction points)
- Kit PRs merged from retro outcomes
- Agent/rule count changes and whether catalogs were updated

---

## After an incident

Pair with [incident-responder.md](../../.cursor/agents/incident-responder.md) post-mortem:

1. Complete blameless post-mortem within 48 hours
2. Run this retro focused on **process gaps** (not re-litigating the incident)
3. File kit improvements before the next similar incident
