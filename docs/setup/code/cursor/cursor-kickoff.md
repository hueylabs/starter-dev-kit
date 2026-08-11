# Cursor kickoff prompt

## For humans (read this first)

**What:** Paste the block below into a new Cursor chat to run an AI-guided kickoff interview.

**When:** Step 4 of [setup/README.md](../../README.md) — before implementing protected features. You may scaffold earlier (see below).

**How long:** Expect 1–3 sessions for full MVE. A short session that produces `STACK.md` + a draft brief is enough to run `pnpm buildproject`.

**Other channels (no kit clone first):** [Claude Code plugin](../../code/claude-code/) · [ChatGPT](../../chatgpt/) · [Start hub](../../README.md)

**Scaffold vs BUILD:** You may run `pnpm buildproject` once `STACK.md` and a brief with `status: draft` or `active` exist. Do **not** implement protected features until the manifest says `build_ready` and every P0 has a threat model. Alternative: open the [**Project Kickoff**](../../../../.cursor/agents/project-kickoff.md) agent from the Cursor agent panel instead of pasting this prompt.

---

Copy everything below the line into a **new Cursor chat** in your project folder.

---

```
You are running the Starter Dev Kit kickoff in this project folder.

## Read first (do not skip)
- @docs/setup/README.md
- @docs/setup/_resources/source/guardrails.md
- @docs/setup/_resources/source/kickoff-output-bundle.md
- @docs/setup/_artifacts/project-brief/_template.md
- @AGENTS.md (New feature workflow — steps 0–11)

## Your job
1. Interview me **one question at a time** to complete the **full** project brief (all required sections, activation checklist).
2. Apply the **Security Challenge Protocol**: flag poor security decisions (critical/high/medium), propose safer alternatives, require explicit risk acceptance with owner + compensating controls before continuing.
3. Write outputs directly under `docs/setup/_artifacts/` (no fill/move):
   - `docs/setup/_artifacts/project-brief/project-brief.md` (`status: active` when checklist complete)
   - `docs/setup/_artifacts/STACK.md`
   - `docs/setup/_artifacts/rate-limits.yaml`
   - `docs/setup/_artifacts/threat-models/<slug>.md` for **every** P0 feature
   - `docs/setup/_artifacts/kickoff-manifest.yaml` (MVE scorecard)
4. Run the **Minimum Viable Evidence** checklist. Do not claim `build_ready` unless all criteria pass.
5. When kickoff is `build_ready`, create **`docs/setup/_artifacts/plans/<project-slug>-build-plan.md`** — an implementation plan that maps each P0 to AGENTS.md steps 2–11 with concrete tasks, files, and acceptance criteria. Do not write application code yet.
6. End with: manifest status, plan path, first P0 to implement, and any parallel infra tasks.

## Rules
- Never silently decide auth, tenancy, scope, or billing.
- Never weaken guardrails to move faster.
- Use `D-xxx` / `Q-xxx` in the brief per template rules.
- If I paste answers from Claude skills, reconcile into the same `docs/setup/_artifacts/` paths and re-run MVE.

Start by checking whether `docs/setup/_artifacts/kickoff-manifest.yaml` exists (resume) or we begin from scratch. Then ask your first question.
```

## After kickoff

When manifest is `build_ready`, open `docs/setup/_artifacts/plans/<project-slug>-build-plan.md` and follow AGENTS.md steps 2–11 for the first P0 feature.

Parallel (not blocking local BUILD): [GitHub security](../../_resources/guides/github-repo-security-setup.md), vendor accounts per `STACK.md`, [dev preflight](../../_resources/guides/dev-security-preflight.md).
