# Kickoff artifacts

**What:** Living project documents generated during kickoff (Step 4). They describe *what* you are building, *how* it is secured, and *when* BUILD is allowed.

**Why:** The kit blocks `pnpm buildproject` until these files prove planning is complete — so you do not scaffold an app without auth, threat models, or scope agreement.

**When to edit:** Whenever product scope, stack, or security posture changes — not only at kickoff.

---

## Generated files (your project)

These paths are **created at kickoff** in your app repo. In the kit repo they do not exist until you run Step 4 — use the **template** links in the table below.

| Living path (after kickoff) | Purpose | You are done when… |
|------|---------|-------------------|
| `project-brief/project-brief.md` | Product requirements, decisions (`D-xxx`), open questions (`Q-xxx`) | Frontmatter `status: active` |
| `STACK.md` | Stack profile — framework, auth, DB, hosting | Matches brief `stack_profile`; points to scaffold + snippets |
| `kickoff-manifest.yaml` | Kickoff pipeline progress + MVE scorecard | `status: build_ready` |
| `rate-limits.yaml` | Per-endpoint rate limit tiers | Filed before BUILD |
| `threat-models/<feature>.md` | STRIDE analysis per P0 feature | One file per P0 before BUILD that feature |
| `plans/<project>-build-plan.md` | BUILD task list (Cursor kickoff) | Optional; maps P0 → AGENTS.md steps |

| Living path | Start from template |
|-------------|---------------------|
| `project-brief/project-brief.md` | [`project-brief/_template.md`](project-brief/_template.md) |
| `STACK.md` | [`../stack/STACK.md.example`](../stack/STACK.md.example) |
| `kickoff-manifest.yaml` | Schema in [`kickoff-output-bundle.md`](../kickoff/kickoff-output-bundle.md#manifest-schema-kickoff-manifestyaml) · example: [`../stack/kickoff-manifest.yaml.example`](../stack/kickoff-manifest.yaml.example) |
| `rate-limits.yaml` | Example in [`kickoff-output-bundle.md`](../kickoff/kickoff-output-bundle.md) |
| `threat-models/<feature>.md` | [`threat-models/_template.md`](threat-models/_template.md) |
| `plans/<project>-build-plan.md` | [`plans/_template.md`](plans/_template.md) |

**Order:** brief **active** → threat models per P0 → manifest **build_ready** → `pnpm buildproject`.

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
- [kickoff/kickoff-output-bundle.md](../kickoff/kickoff-output-bundle.md) — full artifact contract
- [decisions/](../../decisions/README.md) — ADRs linked from brief `D-xxx` rows (example: [`001-kinde-auth.md`](../../decisions/001-kinde-auth.md))
