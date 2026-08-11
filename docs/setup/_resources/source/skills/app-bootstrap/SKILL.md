---
name: app-bootstrap
description: Materialize app skeleton from STACK.md profile manifest — run bootstrap-app.sh with safety checks.
---

# App Bootstrap skill

Creates framework project, folder tree, security stubs, and profile dependencies after the **scaffold** gate passes. Full MVE (`build_ready`) is required before **feature BUILD**, not before skeleton generation.

## Scaffold gate (do not skip in production)

Bootstrap is **blocked** until **all** pass:

1. `docs/setup/_artifacts/STACK.md` present
2. `docs/setup/_artifacts/project-brief/project-brief.md` → frontmatter `status: draft` **or** `active`

`pnpm bootstrap` / `pnpm buildproject` run `scripts/scaffold/check-kickoff-gate.py --mode scaffold` automatically. If the gate fails, stop and complete enough kickoff — do not use `--skip-kickoff-gate` unless the user is a kit maintainer dry-running scaffolds.

## Prerequisites

- Scaffold gate satisfied (above)
- `docs/setup/_artifacts/STACK.md` with `profile` and `scaffold.manifest` / `scaffold.snippets`
- Governance kit installed (`.cursor/rules/security-core.mdc`)
- `profile` matches brief `stack_profile` frontmatter when set

## Read first

- `docs/setup/_artifacts/project-brief/project-brief.md`
- `docs/setup/_artifacts/STACK.md`
- `docs/setup/_resources/stack/scaffolds/<profile>/manifest.yaml`
- `docs/setup/_resources/stack/snippets/<profile>.md`

## Interview (one question at a time)

1. **Gate check** — confirm STACK + brief `draft`\|`active`; if missing, hand back to kickoff-orchestrator
2. **App root** — repo root or subdirectory? (default: consumer project root)
3. **Overwrite** — if `src/` exists, confirm `--force` or stop
4. **Dry run** — offer `pnpm bootstrap -- --dry-run` first (gate still applies unless maintainer uses `--skip-kickoff-gate`)
5. **Execute** — `pnpm bootstrap` or `bash scripts/bootstrap-app.sh`

## Commands

```bash
# Recommended — install kit + gate + bootstrap (from kit repo)
pnpm buildproject -- --app /path/to/your-project

# Bootstrap only (governance kit already installed)
pnpm buildproject

# Lower-level (same gate)
pnpm bootstrap

# Maintainer preview only (bypasses gate)
pnpm buildproject -- --dry-run --skip-kickoff-gate --app /path/to/app
```

## Outputs

- Framework CLI project (when `framework_cli` set in manifest)
- Files from `scaffolds/<profile>/files/` copied to app root
- `mkdir` paths from manifest
- Dependencies via `sfw pnpm add` when lockfile exists
- Kit `scripts/ci/` copied when missing in app

## Post-bootstrap handoff

1. **Step 5b** — GitHub repo security: push to GitHub, then `pnpm setup:github-security` and `pnpm verify:github-security` ([README Step 5b](../../../README.md#step-5b-secure-your-github-repo))
2. Copy `.env.example` → `.env` (placeholders only)
3. `pnpm approve-builds` after lockfile changes
4. Vendor accounts per `docs/setup/_resources/guides/project-kickoff.md`
5. **AGENTS.md** steps 2–11 per P0 (not bootstrap — product features)

## governance-only

Profile has empty scaffold — skip bootstrap; kit maintenance only. Kickoff gate does not apply.

## Security

- Refuse overwrite without explicit `--force` when `src/` exists
- Never write secrets into `.env` during bootstrap
- Use `sfw pnpm add` for dependencies
