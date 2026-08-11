# Kickoff artifacts

**What:** Living project documents generated during kickoff (Step 4). They describe *what* you are building, *how* it is secured, and *when* scaffold vs feature BUILD is allowed.

**Why:** Two different gates apply — scaffold (skeleton) is light; feature BUILD requires full planning evidence so you do not ship auth’d routes without threat models or scope agreement.

**When to edit:** Whenever product scope, stack, or security posture changes — not only at kickoff.

---

## Gates (scaffold vs BUILD)

| Gate | When | Required |
|------|------|----------|
| **Scaffold** (`pnpm buildproject`) | Step 5 — create app skeleton | `STACK.md` + brief `status: draft` **or** `active` |
| **BUILD** (protected features) | Step 6 — implement auth’d routes / P0 | Brief `active` + manifest `build_ready` + P0 threat models + `rate-limits.yaml` |

Enforced by `scripts/scaffold/check-kickoff-gate.py` (`--mode scaffold` vs `--mode build`).

---

## Generated files (your project)

These paths are **created at kickoff** in your app repo. In the kit repo they do not exist until you run Step 4 — use the **template** links in the table below.

| Living path (after kickoff) | Purpose | You are done when… |
|------|---------|-------------------|
| `project-brief/project-brief.md` | Product requirements, decisions (`D-xxx`), open questions (`Q-xxx`) | `draft` or `active` for scaffold; `active` for BUILD |
| `STACK.md` | Stack profile — framework, auth, DB, hosting | Matches brief `stack_profile`; points to scaffold + snippets |
| `kickoff-manifest.yaml` | Kickoff pipeline progress + MVE scorecard | `status: build_ready` before feature BUILD |
| `rate-limits.yaml` | Per-endpoint rate limit tiers | Filed before BUILD |
| `threat-models/<feature>.md` | STRIDE analysis per P0 feature | One file per P0 before BUILD that feature |
| `plans/<project>-build-plan.md` | BUILD task list (Claude orchestrator + Cursor kickoff) | After `build_ready`; maps P0 → AGENTS.md steps |

| Living path | Start from template |
|-------------|---------------------|
| `project-brief/project-brief.md` | [`project-brief/_template.md`](project-brief/_template.md) |
| `STACK.md` | [`../_resources/stack/STACK.md.example`](../_resources/stack/STACK.md.example) |
| `kickoff-manifest.yaml` | Schema in [`../_resources/source/kickoff-output-bundle.md`](../_resources/source/kickoff-output-bundle.md#manifest-schema-kickoff-manifestyaml) · example: [`../_resources/stack/kickoff-manifest.yaml.example`](../_resources/stack/kickoff-manifest.yaml.example) |
| `rate-limits.yaml` | Example in [`../_resources/source/kickoff-output-bundle.md`](../_resources/source/kickoff-output-bundle.md) |
| `threat-models/<feature>.md` | [`threat-models/_template.md`](threat-models/_template.md) |
| `plans/<project>-build-plan.md` | [`plans/_template.md`](plans/_template.md) |

**Order:** STACK + brief (draft\|active) → `pnpm buildproject` (scaffold). Then brief **active** → threat models per P0 → manifest **build_ready** → feature BUILD (Step 6).

---

## Templates and examples

| | Template | Example |
|--|----------|---------|
| Brief | [`project-brief/_template.md`](project-brief/_template.md) | [`example-team-tasks.md`](project-brief/example-team-tasks.md) |
| Threat model | [`threat-models/_template.md`](threat-models/_template.md) | [`example-user-profile.md`](threat-models/example-user-profile.md) |
| BUILD plan | [`plans/_template.md`](plans/_template.md) | — |

Copy templates; do not edit `_template.md` in place.

---

## Git

Commit artifacts to your app repo. They are the source of truth for agents, CI gates, and release checklists.

---

## Related

- [setup/README.md](../README.md) — Steps 1–7 walkthrough
- [kickoff/kickoff-output-bundle.md](../_resources/source/kickoff-output-bundle.md) — full artifact contract
- [decisions/](../../decisions/README.md) — ADRs linked from brief `D-xxx` rows (example: [`001-kinde-auth.md`](../../decisions/001-kinde-auth.md))
