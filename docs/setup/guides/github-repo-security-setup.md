# GitHub repository security setup

**Who this is for:** Someone with access to your GitHub repo **Settings** (you or your admin). Use the GitHub **website** checkboxes below; command-line tools are optional.

**New project context:** [docs/setup/README.md](../README.md) · [Project kick-off §5](project-kickoff.md#5-github-repository-security).

One-time configuration after the first push. Applies to **your app repo** after copying this kit—not only [hueylabs/starter-dev-kit](https://github.com/hueylabs/starter-dev-kit).

## Code security and analysis

**Settings → Code security and analysis** — enable:

- [ ] Dependency graph
- [ ] - [ ] Dependabot alerts
- [ ] - [ ] Dependabot security updates
- [ ] - [ ] Secret scanning
- [ ] - [ ] Secret scanning push protection
- [ ] - [ ] Code scanning (GitHub Actions — uses [`.github/workflows/codeql.yml`](../../../.github/workflows/codeql.yml))

- [ ] See also [`.github/secret_scanning.yml`](../../../.github/secret_scanning.yml) path exclusions (placeholders only).

- [ ] ## Branch protection (`main`)

- [ ] **Settings → Branches → Add rule** for `main`:

- [ ] - [ ] Require a pull request before merging (recommended when collaborators join)
- [ ] - [ ] Require status checks to pass:
- [ ]   - `Secret Scan (Gitleaks)`
- [ ]     - `Analyze` _(CodeQL — kit repo only; see table below)_
- [ ] - [ ] Do not allow bypassing the above settings
- [ ] - [ ] Restrict force pushes
- [ ] - [ ] Restrict deletions

- [ ] Adjust required checks to match job names in `.github/workflows/ci.yml` after the first workflow run.

- [ ] ### Required status checks: kit vs consumer repos

- [ ] Different repo types need different required checks on `main`. Use this table to decide what to require:

- [ ] | Check | `hueylabs/starter-dev-kit` (this repo) | Consumer app repo (after bootstrap) |
- [ ] |---|---|---|
- [ ] | `Secret Scan (Gitleaks)` | ✅ Required (live) | ✅ Required |
- [ ] | `Analyze` (CodeQL) | ✅ Required (live) | ✅ Required |
- [ ] | `Quality Gates` | ⬜ Optional (standards-only, no prod code) | ✅ Required |
- [ ] | `Supply Chain` | ⬜ Optional | ✅ Required (add `SOCKET_SECURITY_API_KEY`) |
- [ ] | `Build` | ⬜ Optional | ✅ Required |

- [ ] **Kit repo** (`hueylabs/starter-dev-kit`): Require only `Secret Scan (Gitleaks)` + `Analyze` because this repo contains standards and templates, not production application code. Quality Gates, Supply Chain, and Build checks exist in CI but are not blocking gates here.

- [ ] **Consumer app repos** (after bootstrapping from this kit): Require all five checks once a successful CI run has registered the job names. Add `SOCKET_SECURITY_API_KEY` so Supply Chain isn't partially skipped (see [Repository secrets](#repository-secrets) below).

- [ ] ## Repository secrets

- [ ] This standards-only repo does not need production `DATABASE_URL`, `KINDE_*`, or `UPSTASH_*` secrets unless you run live integration CI here. CI uses documented placeholders when secrets are unset.

- [ ] Optional for this standards-only repo; required for consumer apps that copy this template and treat supply-chain gates as blocking (see README — Supply chain).

- [ ] `SOCKET_SECURITY_API_KEY` (Socket CLI in CI)
- [ ] | Layer | Needs API key? | What it does |
- [ ] |---|---|---|
- [ ] | Socket Firewall (`sfw pnpm install`) | No | Blocks confirmed malicious packages at install time in CI |
- [ ] | OSV-Scanner | No | Flags HIGH/CRITICAL CVEs in `pnpm-lock.yaml` |
- [ ] | Socket CLI (`socketcli`) | Yes | Post-install project scan; can comment on PRs when `GH_API_TOKEN` is available |

- [ ] Without the secret, the Supply Chain job still runs Firewall + OSV. It emits a workflow warning and skips CLI install/scan steps (`.github/workflows/ci.yml` — Supply Chain job). CI stays green on this repo; consumer apps should add the key so PRs to `main` get full coverage.

- [ ] ### What to do (one-time per GitHub repo)
- [ ] 1. Create a Socket account (free tier is enough for open-source / small teams): https://socket.dev.
- [ ] 2. Create a CI API key in the Socket dashboard: Create API key for CI/CD. Copy the value once — you cannot view it again.
- [ ] 3. Add it as a GitHub Actions secret (repo admin):
- [ ]    - Open the repo on GitHub → **Settings → Secrets and variables → Actions**.
- [ ]       - **New repository secret**.
- [ ]      - **Name**: `SOCKET_SECURITY_API_KEY` (exact spelling — workflows read this name).
- [ ]     - **Value**: paste the key from step 2.
- [ ]    - Save. Do not put the key in `.env`, `package.json`, workflow YAML, or commit messages.
- [ ]    4. Verify in CI:
- [ ]       - Push a commit or open a PR targeting `main`.
- [ ]      - Open **Actions → latest workflow run → Supply Chain** job.
- [ ]     - **With the secret**: steps `Install Socket CLI` and `Socket Security Scan` run; no `SOCKET_SECURITY_API_KEY not set` warning.
- [ ]    - **Without the secret**: warning in the log; those two steps are skipped; Firewall + OSV steps still run.
- [ ]    5. Optional — weekly deep scan: `.github/workflows/supply-chain-scheduled.yml` uses the same secret when set (Monday 06:00 UTC).

- [ ]    ### Org-wide secret (many repos)

- [ ]    If every hueylabs app repo needs the same key: Organization → **Settings → Secrets and variables → Actions → New organization secret** → name `SOCKET_SECURITY_API_KEY`, scope to selected repositories. Repo-level secrets override org secrets with the same name.

- [ ]    ### Security rules
- [ ]    - Treat the key like a password: rotate in Socket if it leaks; revoke old keys in the Socket dashboard.
- [ ]    - Never commit or log the key. Gitleaks and GitHub secret scanning are not a substitute for keeping it out of git.
- [ ]    - PR comments from Socket use `GITHUB_TOKEN` in CI — no extra secret for that.

- [ ]    ### Consumer app repos (after copying the template)

- [ ]    For a private or production app repo, add `SOCKET_SECURITY_API_KEY` during project kickoff (vendor checklist) and require a clean Supply Chain job before merge. See also Socket Firewall for local `sfw pnpm add` vs CLI in CI.

- [ ]    Branch protection checks: After a successful CI run on `main`, add `Secret Scan (Gitleaks)` and `Quality Gates` under **Settings → Branches → Edit rule**. Code scanning shows "Needs setup" until CodeQL completes once.

- [ ]    ## Organization

- [ ]    Require 2FA for all hueylabs members with write access to public repos.

- [ ]    ## Verify after push
- [ ]    - **Actions** tab — secret-scan and quality jobs green on `main`.
- [ ]    - **Security** tab — review any Dependabot or secret-scanning alerts.
- [ ]    - Locally before future commits: `pnpm audit:secrets` (or `./scripts/run-gitleaks.sh`)

- [ ]    ## Automated GitHub settings check

- [ ]    Requires GitHub CLI and repo admin access:

- [ ]    ```
- [ ]    gh auth login
- [ ]    pnpm verify:github-security
- [ ]    ```

- [ ]    The script confirms Secret scanning, Secret scanning push protection, and Dependabot security updates via the GitHub API. If unauthenticated, it prints the manual checklist above.

- [ ]    ## Manual steps (maintainer)

- [ ]    ### Two-factor authentication

- [ ]    Enable 2FA on every GitHub account with write access to this repo: **Settings → Password and authentication → Two-factor authentication**.

- [ ]    ### Socket CLI (optional on this repo)

- [ ]    Full steps: [Repository secrets → SOCKET_SECURITY_API_KEY](#repository-secrets) above. Short version: Socket account → CI API key → GitHub Actions secret `SOCKET_SECURITY_API_KEY` → re-run Supply Chain on a PR to `main`.

- [ ]    ### Branch protection

- [ ]    After a green CI run on `main`, require these status checks under **Settings → Branches → main**:

- [ ]    - `Secret Scan (Gitleaks)`
- [ ]    - `Quality Gates`

- [ ]    Enable **Do not allow bypassing** for administrators. Or run:

- [ ]    ```
- [ ]    gh api --method PUT repos/hueylabs/starter-dev-kit/branches/main/protection \
- [ ]    -f required_status_checks[strict]=true \
- [ ]    -f enforce_admins=true \
- [ ]    -F required_status_checks[checks][][context]='Secret Scan (Gitleaks)' \
- [ ]    -F required_status_checks[checks][][context]='Quality Gates'
- [ ]    ```
