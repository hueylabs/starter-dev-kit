# Keeping in sync with starter-dev-kit

> **Who this is for:** Teams with an existing app repo that want updated rules, agents, and CI from upstream.  
> **What:** Pull governance files from [hueylabs/starter-dev-kit](https://github.com/hueylabs/starter-dev-kit) via `scripts/sync-starterkit.sh` — preview then `--apply`.  
> **When:** **Skip until your app exists and you have shipped v1.** Then quarterly or when upstream releases security fixes.  
> **Why:** Keeps kit improvements without re-scaffolding or losing your app code.

Your app repo (e.g. a consultancy project with the governance kit installed) can pull **governance, CI, and docs** from upstream without copying the whole kit again. App code, env, and product docs stay in your repo.

**Mechanism:** a `starterkit` git remote + [`scripts/sync-starterkit.sh`](../../../scripts/sync-starterkit.sh) (preview, then `--apply`). No submodules, no npm package.

---

## What gets synced

| Upstream (starter-dev-kit) | Local (your app) |
|----------------------------|------------------|
| `.cursor/rules/` | `.cursor/rules/` |
| `.cursor/agents/` | `.cursor/agents/` |
| `.github/workflows/` | `.github/workflows/` |
| `docs/operations/` | `docs/operations/` |
| `docs/audits/` | `docs/audits/` |
| `docs/setup/_artifacts/threat-models/_template.md` | `docs/setup/_artifacts/threat-models/_template.md` |
| `docs/operations/runbooks/` | `docs/operations/runbooks/` |
| `.gitleaks.toml` | `.gitleaks.toml` |
| `scripts/ci/` | `scripts/ci/` |
| `scripts/setup/` | `scripts/setup/` |
| `scripts/sync-starterkit.sh` | `scripts/sync-starterkit.sh` |
| `docs/setup/_resources/guides/starterkit-sync.md` | `docs/setup/_resources/guides/starterkit-sync.md` |

## What never gets synced (you own these)

- `docs/setup/_artifacts/project-brief/project-brief.md`
- `docs/decisions/`
- `src/`
- `.env`, `.env.example`
- `package.json`, `pnpm-lock.yaml`
- `CHANGELOG.md`, `README.md`

---

## One-time setup (consultancy / consumer repo)

1. **Add the remote** (local `.git/config` only — not committed):

   ```bash
   git remote add starterkit https://github.com/hueylabs/starter-dev-kit.git
   git fetch starterkit
   ```

   Optional: add a comment in `.git/config` under `[remote "starterkit"]` explaining it is the upstream standards kit (see this doc).

2. **Bootstrap the script** (if your repo was created before sync existed):

   Copy once from starter-dev-kit:

   - `scripts/sync-starterkit.sh`
   - `docs/setup/_resources/guides/starterkit-sync.md`

   Or re-run governance kit copy for those paths, then use sync for all future updates.

3. **Initial version pin (optional):**

   - Leave `.starterkit-version` absent — first preview treats everything as “never synced”.
   - Or write the SHA of the kit commit you used at initial install so the first diff only shows **new** upstream changes.

---

## Run a sync

### 1. Preview (no file changes)

```bash
bash scripts/sync-starterkit.sh
```

This will:

- `git fetch starterkit`
- Show commits on synced paths since `.starterkit-version` (if present)
- Show diffs for review (upstream delta + local customisations vs `starterkit/main`)

### 2. Apply (after review)

```bash
bash scripts/sync-starterkit.sh --apply
```

This will:

- Copy upstream files into the paths above (via `git archive` — does not delete extra local-only files in those dirs)
- Write the current `starterkit/main` SHA to `.starterkit-version` at repo root (created on first `--apply`)

Then:

```bash
git status
git diff
```

Commit on a branch when satisfied, e.g. `chore/sync-starterkit-2026-06-04`.

### Dirty working tree

`--apply` refuses to run if `git status` is not clean. Override only if intentional:

```bash
GIT_ALLOW_DIRTY=1 bash scripts/sync-starterkit.sh --apply
```

### Override ref or remote

```bash
STARTERKIT_REF=starterkit/v1.6.0 bash scripts/sync-starterkit.sh
STARTERKIT_REMOTE=origin bash scripts/sync-starterkit.sh   # dev test in template repo only
```

---

## Review the diff

- Read every hunk under `.github/workflows/` before committing.
- Upstream CI assumes the **kit repo layout** (no `src/` at root). Bootstrapped apps use **root** `src/` and `pnpm-lock.yaml`.
- After sync, confirm `detect-scaffold` / job `defaults.run.working-directory` still match **your** layout. Keep consultancy-specific `secrets` and `vars` — do not overwrite with upstream placeholders blindly.

---

## Merge conflicts and customisations

**Rule: consultancy customisations win.**

- The script **overwrites files that exist upstream** in synced paths; it does **not** remove extra files you added locally in those directories.
- If you customised a synced file (e.g. a workflow or rule), `--apply` may overwrite your edits with upstream. Use `git diff` after apply and restore your hunks, or edit in a three-way merge tool.
- For `.github/workflows/`, prefer merging upstream security improvements into your workflow rather than a blind replace.

---

## Recommended cadence

| When | Action |
|------|--------|
| After a **minor** starter-dev-kit release | Preview sync, review, apply, PR |
| **Monthly** maintenance | Same, or skip if changelog shows no relevant path changes |
| Before a **major** platform change | Read upstream [CHANGELOG.md](https://github.com/hueylabs/starter-dev-kit/blob/main/CHANGELOG.md) first |

Check upstream template version in the [starter-dev-kit README](https://github.com/hueylabs/starter-dev-kit/blob/main/README.md).

---

## Current tracked version

```bash
cat .starterkit-version
```

Compare to latest upstream:

```bash
git fetch starterkit
git rev-parse starterkit/main
git log -1 --oneline "$(cat .starterkit-version)"
git log --oneline "$(cat .starterkit-version)..starterkit/main" -- .cursor/rules/
```

After `--apply`, `.starterkit-version` is the full 40-character SHA you just synced from.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `missing git remote 'starterkit'` | Run one-time setup above |
| `working tree is not clean` | Commit, stash, or `GIT_ALLOW_DIRTY=1` |
| Empty diff but you expect changes | Confirm `.starterkit-version` — may already be at `starterkit/main` for those paths |
| `scripts/ci/` | Bootstrap copies kit CI hints when missing in app |
| Governance-only (no app code) | Sync still works; `scripts/ci/` is created on apply if missing |

---

## Maintainer note (starter-dev-kit repo)

Contributors to **hueylabs/starter-dev-kit** use `origin` only. Consumer repos add `starterkit` and run this script. See [CONTRIBUTING.md](../../../CONTRIBUTING.md#keeping-in-sync-with-starterkit).

---

## Definition of done (consultancy repo)

| Check | Expected |
|-------|----------|
| `git remote -v` | Includes `starterkit` → `https://github.com/hueylabs/starter-dev-kit.git` |
| `bash scripts/sync-starterkit.sh` | Exits 0; shows scoped diff |
| `bash scripts/sync-starterkit.sh --apply` | Updates synced paths and `.starterkit-version` |
| This doc | Present at `docs/setup/_resources/guides/starterkit-sync.md` |

In the template repo, test preview with `STARTERKIT_REMOTE=origin bash scripts/sync-starterkit.sh` (no `starterkit` remote required for maintainers).
