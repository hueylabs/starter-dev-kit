---
name: start-project
description: Fetch starter-dev-kit from GitHub at KIT_VERSION into the project root and run scaffold (pnpm buildproject). Use after STACK + brief draft|active.
disable-model-invocation: true
---

# Start project (scaffold handoff)

Fetch the kit from GitHub and materialize the app skeleton. This is the **only** phase that requires network access to the kit repo. Do not require a pre-existing local kit checkout for the interview.

## Project root

Read `project_root` from `docs/setup/_artifacts/kickoff-manifest.yaml`. If missing, ask once.

## Scaffold gate

All must pass:

1. `docs/setup/_artifacts/STACK.md` present under project root
2. Brief `status: draft` or `active`

If missing, stop and resume kickoff. Do not bypass the gate unless the user explicitly confirms a maintainer dry-run.

## KIT_VERSION

Read `KIT_VERSION` from this plugin root (sibling of `skills/`). Default remote:

`https://github.com/hueylabs/starter-dev-kit.git`

Prefer tag `v$KIT_VERSION` if it exists; otherwise use the commit/tag named exactly as `KIT_VERSION`, else `main` with a clear warning to the user.

## Procedure (one confirmation at a time)

1. Confirm project root and that overwrite of existing `src/` needs `--force` if present.
2. Clone or sparse-fetch the kit into a temp directory (do not wipe user artifacts).
3. Install governance into project root using the kit’s documented path — typically:

   ```bash
   pnpm buildproject -- --app "$PROJECT_ROOT"
   ```

   run from the fetched kit directory (after `pnpm install` in the kit if required by the kit README).

4. If the project root **is empty of kit scripts** but already has `docs/setup/_artifacts/`, prefer:

   ```bash
   git clone --depth 1 --branch <resolved-ref> https://github.com/hueylabs/starter-dev-kit.git /tmp/starter-dev-kit
   cd /tmp/starter-dev-kit && pnpm install && pnpm buildproject -- --app "$PROJECT_ROOT"
   ```

5. Preserve existing `docs/setup/_artifacts/**` — never overwrite the user’s brief/STACK/threat models/manifest/plans with examples.

6. Post-scaffold: remind user of GitHub security (`pnpm setup:github-security` after push), `.env` from `.env.example`, and BUILD plan / AGENTS steps 2–11.

## Security

- Never write secrets into `.env`
- Refuse destructive overwrite without explicit confirmation
- Use `sfw pnpm add` when adding dependencies if the kit requires it
