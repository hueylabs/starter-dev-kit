# GitHub repository security setup

> **Who this is for:** Someone with **repo admin** access on GitHub (you or your admin).  
> **What:** One-time setup — Dependabot, secret scanning, branch protection, and related settings via `pnpm setup:github-security`.  
> **When:** **After Step 5** (first push to GitHub) and **before Step 6** (BUILD features). Re-run after CI workflow changes.  
> **Why:** Branch protection stops direct pushes to `main`; secret scanning catches leaked keys before attackers do.

**New project context:** [docs/setup/README.md](../../README.md) · [Project kick-off §5](project-kickoff.md#5-github-repository-security).

One-time configuration after the first push. Applies to **your app repo** after copying this kit—not only [hueylabs/starter-dev-kit](https://github.com/hueylabs/starter-dev-kit).

## Quick setup (recommended)

Requires [GitHub CLI](https://cli.github.com/), `gh auth login`, and **repo admin** on the remote.

```bash
gh auth login
pnpm setup:github-security          # apply settings
pnpm verify:github-security         # verify only
pnpm setup:github-security --dry-run   # preview changes
```

The script:

1. Resolves `owner/repo` from your git remote (or `GITHUB_REPOSITORY`).
2. Enables Dependabot alerts, Dependabot security updates, secret scanning, and push protection (when your plan allows).
3. Turns on **delete branch on merge** and **allow update branch** on PRs.
4. Configures branch protection on `main` with profile-specific required checks:
   - **Kit** (no `src/`): `Secret Scan (Gitleaks)`, `Analyze`
   - **Full app** (`svelte.config.js` present — e.g. `sveltekit-neon-kinde-do`): also `Quality Gates`, `Supply Chain`, `Build`
   - **Lean/stub app** (`src/` + `package.json` but no full SvelteKit scaffold): `Quality Gates`, `Supply Chain` only (CI never emits a `Build` check for lean profiles)

Force a profile: `pnpm setup:github-security -- --profile kit` or `--profile app`.

After bootstrap on a consumer app, run `pnpm setup:github-security` again (or `--profile app`) once CI has completed at least once on `main` or a PR.

## Code security and analysis

**Settings → Code security and analysis** — enable:

- [ ] Dependency graph
- [ ] Dependabot alerts
- [ ] Dependabot security updates
- [ ] Secret scanning
- [ ] Secret scanning push protection
- [ ] Code scanning (GitHub Actions — uses [`.github/workflows/codeql.yml`](../../../.github/workflows/codeql.yml))

See also [`.github/secret_scanning.yml`](../../../.github/secret_scanning.yml) path exclusions (placeholders only).

## Branch protection (`main`)

**Automated:** `pnpm setup:github-security` (see [Quick setup](#quick-setup-recommended)).

**Manual fallback** — **Settings → Branches → Add rule** for `main`:

- [ ] Require a pull request before merging (recommended when collaborators join)
- [ ] Require status checks to pass (profile-specific — see Quick setup)
- [ ] Do not allow bypassing the above settings
- [ ] Restrict force pushes
- [ ] Restrict deletions

Adjust required checks to match job `name:` fields in [`.github/workflows/ci.yml`](../../../.github/workflows/ci.yml) after the first workflow run.

## Repository secrets

This **standards-only** repo does not need production `DATABASE_URL`, `KINDE_*`, or `UPSTASH_*` secrets unless you run live integration CI here. CI uses documented placeholders when secrets are unset.

Optional for this **standards-only** repo; **required** for consumer apps that copy this template and treat supply-chain gates as blocking (see [README — Supply chain](../../../README.md#supply-chain-security)).

### `SOCKET_SECURITY_API_KEY` (Socket CLI in CI)

| Layer | Needs API key? | What it does |
|-------|----------------|--------------|
| **Socket Firewall** (`sfw pnpm install`) | No | Blocks confirmed malicious packages at install time in CI |
| **OSV-Scanner** | No | Flags HIGH/CRITICAL CVEs in `pnpm-lock.yaml` |
| **Socket CLI** (`socketcli`) | **Yes** | Post-install project scan; can comment on PRs when `GH_API_TOKEN` is available |

Without the secret, the **Supply Chain** job still runs Firewall + OSV. It emits a workflow warning and **skips** CLI install/scan steps ([`.github/workflows/ci.yml`](../../../.github/workflows/ci.yml) — `Supply Chain` job). CI stays green on this repo; consumer apps should add the key so PRs to `main` get full coverage.

#### What to do (one-time per GitHub repo)

1. **Create a Socket account** (free tier is enough for open-source / small teams): [https://socket.dev](https://socket.dev/).
2. **Create a CI API key** in the Socket dashboard: [Create API key for CI/CD](https://docs.socket.dev/docs/create-socket-api-key-for-cicd). Copy the value once — you cannot view it again.
3. **Add it as a GitHub Actions secret** (repo admin):
   - Open the repo on GitHub → **Settings** → **Secrets and variables** → **Actions**.
   - **New repository secret**.
   - Name: `SOCKET_SECURITY_API_KEY` (exact spelling — workflows read this name).
   - Value: paste the key from step 2.
   - Save. Do **not** put the key in `.env`, `package.json`, workflow YAML, or commit messages.
4. **Verify in CI**:
   - Push a commit or open a PR targeting `main`.
   - Open **Actions** → latest workflow run → **Supply Chain** job.
   - With the secret: steps **Install Socket CLI** and **Socket Security Scan** run; no `SOCKET_SECURITY_API_KEY not set` warning.
   - Without the secret: warning in the log; those two steps are skipped; Firewall + OSV steps still run.
5. **Optional — weekly deep scan**: [`.github/workflows/supply-chain-scheduled.yml`](../../../.github/workflows/supply-chain-scheduled.yml) uses the same secret when set (Monday 06:00 UTC).

#### Org-wide secret (many repos)

If every `hueylabs` app repo needs the same key: **Organization** → **Settings** → **Secrets and variables** → **Actions** → **New organization secret** → name `SOCKET_SECURITY_API_KEY`, scope to selected repositories. Repo-level secrets override org secrets with the same name.

#### Security rules

- Treat the key like a password: rotate in Socket if it leaks; revoke old keys in the Socket dashboard.
- Never commit or log the key. Gitleaks and GitHub secret scanning are not a substitute for keeping it out of git.
- PR comments from Socket use `GITHUB_TOKEN` in CI — no extra secret for that.

#### Consumer app repos (after copying the template)

For a private or production app repo, add `SOCKET_SECURITY_API_KEY` during [project kickoff](project-kickoff.md) (vendor checklist) and require a clean **Supply Chain** job before merge. See also [Socket Firewall](socket-firewall.md) for local `sfw pnpm add` vs CLI in CI.

**Branch protection checks:** After a successful CI run on `main`, run `pnpm setup:github-security`. Full apps get `Quality Gates`, `Supply Chain`, and `Build`; lean/stub scaffolds omit `Build` (see `scripts/setup/github-repo-security.sh`). Code scanning shows “Needs setup” until [CodeQL](https://github.com/hueylabs/starter-dev-kit/actions/workflows/codeql.yml) completes once.

## Organization

Require **2FA** for all `hueylabs` members with write access to public repos.

## Verify after push

1. **Actions** tab — `secret-scan` and `quality` jobs green on `main`.
2. **Security** tab — review any Dependabot or secret-scanning alerts.
3. Locally before future commits: `pnpm audit:secrets` (or `./scripts/run-gitleaks.sh`)

### Verify settings

```bash
pnpm verify:github-security
```

Confirms code-security settings and branch protection for the detected profile. Same script as setup (`scripts/setup/github-repo-security.sh --verify`).

## Manual steps (maintainer)

### Two-factor authentication

Enable **2FA** on every GitHub account with write access to this repo: **Settings → Password and authentication → Two-factor authentication**.

### Socket CLI (optional on this repo)

Full steps: [Repository secrets → `SOCKET_SECURITY_API_KEY`](#socket_security_api_key-socket-cli-in-ci) above. Short version: Socket account → CI API key → GitHub Actions secret `SOCKET_SECURITY_API_KEY` → re-run **Supply Chain** on a PR to `main`.

### Branch protection

After a green CI run on `main`:

```bash
pnpm setup:github-security
```

Kit repos get `Secret Scan (Gitleaks)` + `Analyze`. Bootstrapped app repos also require `Quality Gates`, `Supply Chain`, and `Build`.
