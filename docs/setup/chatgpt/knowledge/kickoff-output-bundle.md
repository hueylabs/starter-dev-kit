# Kickoff output bundle

Contract for Claude skills, Cursor kickoff prompt, and **Project Kickoff** agent. All generated living files live under **`docs/setup/_artifacts/`**.

---

## File map (save Claude / Cursor outputs here)

| Artifact | Path |
|----------|------|
| Project brief (living) | `docs/setup/_artifacts/project-brief/project-brief.md` |
| Stack profile | `docs/setup/_artifacts/STACK.md` |
| Kickoff manifest | `docs/setup/_artifacts/kickoff-manifest.yaml` |
| Rate limits | `docs/setup/_artifacts/rate-limits.yaml` |
| Threat models | `docs/setup/_artifacts/threat-models/<slug>.md` |
| BUILD implementation plan | `docs/setup/_artifacts/plans/<project-slug>-build-plan.md` |
| Custom stack profile rule | `.cursor/rules/stacks/<profile>.mdc` (if no bundled profile) |
| Env placeholders | `.env.example` (project root delta) |

**Templates:** [`project-brief/_template.md`](../_artifacts/project-brief/_template.md) · [`threat-models/_template.md`](../_artifacts/threat-models/_template.md) · [`plans/_template.md`](../_artifacts/plans/_template.md) · [`STACK.md.example`](../stack/STACK.md.example)

---

## Tier A — Required before BUILD

| # | File | Producer |
|---|------|----------|
| 1 | `project-brief/project-brief.md` | Project Brief skill / Cursor prompt |
| 2 | `STACK.md` | Stack Definition skill |
| 3 | `threat-models/<slug>.md` per P0 | Threat Modeller skill |
| 4 | `rate-limits.yaml` | Rate Limit Config skill |
| 5 | `kickoff-manifest.yaml` | Guardrail Validator / Orchestrator |
| 5b | `plans/<project-slug>-build-plan.md` | Orchestrator / Cursor kickoff **after** `build_ready` (not an MVE input) |

## Tier B — When needed

| # | File | When |
|---|------|------|
| 6 | `.cursor/rules/stacks/<profile>.mdc` | User stack has no bundled profile |
| 7 | `.env.example` delta | New vendors / env vars |
| 8 | App bootstrap run | After **scaffold** gate (STACK + brief `draft`\|`active`); may run before full MVE — `pnpm bootstrap` / `pnpm buildproject` (governance-only skips) |

## Tier C — After bootstrap, before BUILD

| # | Task | When |
|---|------|------|
| 9 | GitHub repo security | [README Step 5b](../README.md#step-5b-secure-your-github-repo) — `pnpm setup:github-security` after push |
| 10 | Vendor accounts | Per `project-kickoff.md` §6 |

## Tier D — Parallel (not blocking local BUILD)

Staging deploy, pentest, full ship checklist.

---

## Activation checklist (unchanged rigor)

Before `status: active` on the brief:

- [ ] Required sections 1–12, 15–17 have substantive content
- [ ] P0 features listed in §5
- [ ] §8 Roles & permissions matrix drafted
- [ ] No Open questions with `Blocks: yes` unless deferred with owner + date
- [ ] `stack_profile` frontmatter matches `docs/setup/_artifacts/STACK.md` `profile`
- [ ] Decisions registry reviewed

---

## Minimum Viable Evidence (MVE) — `build_ready`

`status: build_ready` only when **all** pass:

1. **Brief** — `project-brief.md` exists, `status: active`, sections 1–12 + 15–17 substantive; valid `D-xxx` / `Q-xxx`
2. **Scope-security mapping** — every P0 has a slug and `threat-models/<slug>.md` path
3. **Threat models** — STRIDE table complete; residual `high`/`critical` has owner + review date
4. **Rate limits** — `rate-limits.yaml` covers all public state-changing P0 endpoint classes; tiers specify window, limit, key, `429`/`Retry-After`
5. **Stack consistency** — `STACK.md` exists; brief `stack_profile` matches; profile `.mdc` exists when required
6. **Guardrail status** — no unresolved `critical` flags; `high` remediated or accepted with compensating controls
7. **Handoff** — no `Blocks: yes` without owner, date, deferral note

See also [`guardrails.md`](guardrails.md) MVE summary.

**Example manifest:** [`../stack/kickoff-manifest.yaml.example`](../stack/kickoff-manifest.yaml.example) — copy to `docs/setup/_artifacts/kickoff-manifest.yaml` in your project.

---

## Manifest schema (`kickoff-manifest.yaml`)

```yaml
version: 1
status: draft|build_ready|blocked
generated_at: YYYY-MM-DD
setup_root: docs/setup
artifacts_root: docs/setup/_artifacts

brief:
  path: docs/setup/_artifacts/project-brief/project-brief.md
  status: draft|active|archived
  activation_checklist:
    required_sections_complete: true|false
    p0_listed: true|false
    permissions_matrix_drafted: true|false
    no_unmanaged_blockers: true|false
    stack_profile_match: true|false

stack:
  path: docs/setup/_artifacts/STACK.md
  profile: <string>
  profile_rule_path: .cursor/rules/stacks/<profile>.mdc
  profile_rule_exists: true|false
  scaffold_manifest: docs/setup/_resources/stack/scaffolds/<profile>/manifest.yaml
  scaffold_snippets: docs/setup/_resources/stack/snippets/<profile>.md
  bootstrap_status: pending|done|skipped|deferred

p0_features:
  - slug: <string>
    threat_model: docs/setup/_artifacts/threat-models/<slug>.md
    threat_model_exists: true|false
    status: draft|accepted
    residual_risk: low|medium|high|critical
    risk_owner: <string|null>
    review_date: YYYY-MM-DD|null

rate_limits:
  path: docs/setup/_artifacts/rate-limits.yaml
  exists: true|false
  p0_public_mutation_coverage: true|false

security_flags:
  critical_open: 0
  high_open: 0
  accepted_high:
    - id: <string>
      guardrail: G-xxx
      reason: <string>
      compensating_controls: [<string>]
      owner: <string>
      review_date: YYYY-MM-DD

guardrails: docs/setup/_resources/source/guardrails.md
agents_workflow: AGENTS.md#new-feature-workflow

blocking_questions:
  - id: Q-xxx
    deferred: true|false
    owner: <string>
    target_date: YYYY-MM-DD
```

---

## Validator output contract

`guardrail-validator` / Cursor kickoff must produce:

- **Decision:** `PASS` | `FAIL`
- **Scorecard:** each MVE criterion with pass/fail + evidence path
- **Actionable gaps:** file/section to fix next
- **Verdict:** one line for orchestrator (`build_ready` or remain `draft`)

---

## Channels

| Channel | Entry |
|---------|--------|
| **Claude skills** | [`skills/README.md`](skills/README.md) |
| **Cursor** | [`docs/setup/code/cursor/cursor-kickoff.md`](../../code/cursor/cursor-kickoff.md) |
| **Cursor agent** | [`.cursor/agents/project-kickoff.md`](../../../.cursor/agents/project-kickoff.md) |

Both channels write the same paths and must pass the same MVE gate.
