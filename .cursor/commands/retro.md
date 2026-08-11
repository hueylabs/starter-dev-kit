# Retro and rules feedback

**Who:** Developer or team lead after completing a feature, sprint, or significant milestone.

**What:** Runs the REFLECT phase from builder-ethos — capture what worked, what dragged, and patterns worth encoding as rules or agents.

**When:** After shipping a feature, closing a sprint, or before quarterly rules review. Takes 15–30 minutes.

**Why:** The kit improves when real friction becomes rules. Without REFLECT, the same mistakes repeat and the kit drifts from how you actually work.

---

## Execute

Follow [docs/operations/retro-and-rules-feedback.md](../../docs/operations/retro-and-rules-feedback.md):

1. **What went well?** — patterns to keep or promote
2. **What took longer than expected?** — root cause, not symptoms
3. **What would we do differently?** — concrete changes
4. **Patterns worth encoding?** — route to:
   - New or updated `.cursor/rules/` entry
   - Agent tweak in `.cursor/agents/`
   - Guardrail in `docs/setup/_resources/source/guardrails.md`
   - ADR in `docs/decisions/` if architectural

---

## Output

Produce a short retro note (can live in PR description, team doc, or `docs/decisions/` if architectural):

- Date, scope (feature/sprint)
- Top 3 keep / top 3 change
- Kit improvements filed (rule PR, agent update, or deferred with owner)

Feed outcomes into [quarterly-rules-review.md](../../docs/operations/quarterly-rules-review.md) at quarter end.
