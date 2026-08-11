# Project kickoff

**Who:** Anyone starting a new app or re-scoping an existing one before BUILD.

**What:** Runs the kickoff interview to produce the living artifacts under `docs/setup/artifacts/` — brief, stack profile, threat models, rate limits, and manifest.

**When:** Before creating the app skeleton or implementing protected features. A short kickoff (STACK + draft brief) is enough for `pnpm buildproject`; full MVE/`build_ready` is required before feature BUILD.

**Why:** Without kickoff, the AI guesses scope, auth model, and schema — wrong assumptions discovered after implementation cost far more than a 1–3 session interview.

---

## Choose your path

| Method | How |
|--------|-----|
| **Cursor agent** | Open **Project Kickoff** agent from the agent picker |
| **Cursor prompt** | Paste [docs/setup/kickoff/prompts/cursor-kickoff.md](../../docs/setup/kickoff/prompts/cursor-kickoff.md) below the line |
| **Claude skills** | Run skills in order per [docs/setup/kickoff/skills/README.md](../../docs/setup/kickoff/skills/README.md) |

---

## Expected outputs

### Enough to scaffold (`pnpm buildproject`)

1. `docs/setup/artifacts/STACK.md`
2. `docs/setup/artifacts/project-brief/project-brief.md` — `status: draft` **or** `active`

### Required before feature BUILD (`build_ready`)

1. Brief — `status: active`
2. `docs/setup/artifacts/threat-models/<slug>.md` per P0 feature
3. `docs/setup/artifacts/rate-limits.yaml`
4. `docs/setup/artifacts/kickoff-manifest.yaml` — `status: build_ready`

See [kickoff-output-bundle.md](../../docs/setup/kickoff/kickoff-output-bundle.md) for the full contract.

---

## After enough for scaffold

1. `pnpm buildproject` (or `pnpm bootstrap` in an existing app folder)
2. [Step 5b — GitHub security](../../docs/setup/README.md#step-5b-secure-your-github-repo) (recommended before public remotes)
3. Finish MVE → `build_ready`, then start features with `/new-feature`

Example brief: [example-team-tasks.md](../../docs/setup/artifacts/project-brief/example-team-tasks.md)
