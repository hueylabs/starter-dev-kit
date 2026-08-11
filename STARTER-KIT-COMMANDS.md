# Starter kit commands (plain English)

This guide explains **every command you need to build an app** with the Starter Dev Kit. No prior terminal experience assumed.

**Building your first app?** Read [docs/setup/README.md](docs/setup/README.md) Steps 1–4 for the story, then use this file for commands.

**Weekend path:** [docs/setup/_resources/guides/weekend-path.md](docs/setup/_resources/guides/weekend-path.md) · **Stuck?** [docs/setup/_resources/faq.md](docs/setup/_resources/faq.md)

---

## How to use this guide

### What is the “terminal”?

The **terminal** is a text window where you type commands instead of clicking buttons. In Cursor: **View → Terminal**. Commands run in the folder you have open — that matters (see below).

### Two folders you will work in

| Folder | What it is | Example path |
|--------|------------|--------------|
| **Kit folder** | The starter-dev-kit you cloned from GitHub. Holds rules, agents, and setup docs. | `~/projects/starter-dev-kit` |
| **App folder** | *Your* project after scaffolding. Holds `src/`, your code, and a copy of the kit’s governance files. | `~/projects/my-saas` |

Most **setup** commands run in the kit folder or app folder as noted. Most **daily coding** commands run in your **app folder only**.

### What does `pnpm` mean?

**pnpm** runs scripts defined in `package.json`. When you see `pnpm dev`, you are saying: “run the `dev` script for this project.” You must run `pnpm install` first so dependencies exist.

### What does `--` mean?

Some commands accept extra flags after `--`. Example:

```bash
pnpm buildproject -- --app "$HOME/projects/my-app"
```

Everything after `--` is passed to the underlying script, not to pnpm itself.

---

## Helpful docs (when you want more detail)

| Doc | Use when… |
|-----|-----------|
| [docs/setup/README.md](docs/setup/README.md) | You want the full step-by-step setup story (Steps 1–7). |
| [AGENTS.md](AGENTS.md) | You want to know which Cursor AI agent to open for a task. |
| [docs/setup/_resources/guides/socket-firewall.md](docs/setup/_resources/guides/socket-firewall.md) | You are installing packages and want extra malware protection. |
| [docs/setup/_resources/guides/starterkit-sync.md](docs/setup/_resources/guides/starterkit-sync.md) | Your app already exists and you want newer kit rules/CI. |

---

## Phase 0 — Install tools (once per computer)

Do this before anything else. Each tool has a job; you only install each one once.

### Check or install Node.js

**What:** Node runs JavaScript on your computer (not in the browser). The kit and your app need it.

**When:** Before any `pnpm` command.

```bash
node -v
```

You want `v20.x.x` or higher. If the command fails or the number is below 20, install **LTS** from [nodejs.org](https://nodejs.org/), then restart Cursor.

---

### Install pnpm

**What:** pnpm downloads and manages the libraries your project uses.

**When:** Right after Node is installed.

```bash
npm install -g pnpm
pnpm -v
```

---

### Enable Corepack (optional but tidy)

**What:** Makes pnpm use the exact version the project expects (written in `package.json`).

**When:** Once, on a new machine, before `pnpm install` in the kit.

```bash
corepack enable
```

**Why:** Avoids “works on my machine” version mismatches.

---

### Install Gitleaks

**What:** Scans your code for accidentally committed secrets (API keys, passwords).

**When:** Before your first git commit in any project using this kit. macOS:

```bash
brew install gitleaks
```

**Why:** A pre-commit hook will block commits that contain secrets. Without Gitleaks installed, that hook cannot run locally.

---

### Install GitHub CLI (`gh`)

**What:** Lets terminal commands configure your GitHub repo (branch protection, secret scanning, etc.).

**When:** Before **Step 5b — Secure GitHub** (after you have pushed your app to GitHub).

```bash
brew install gh
gh auth login
```

Follow the prompts to log in once.

---

### Install Socket Firewall (`sfw`) — recommended

**What:** Wraps `pnpm install` and `pnpm add` to block known malicious packages.

**When:** Before installing app dependencies or adding new libraries.

```bash
npm install -g sfw
```

**Why:** Supply-chain attacks often arrive through npm packages. Use `sfw pnpm add` instead of plain `pnpm add` for new dependencies.

---

## Phase 1 — Download the kit

**When:** You are starting a new project and do not have the kit on your machine yet.

**Where:** Any folder where you keep code (e.g. `~/projects`).

```bash
cd ~/projects
git clone https://github.com/hueylabs/starter-dev-kit.git
cd starter-dev-kit
corepack enable
pnpm install
```

| Step | What it does | Why |
|------|----------------|-----|
| `git clone …` | Copies the kit from GitHub to your disk. | You need the kit locally before planning or scaffolding. |
| `cd starter-dev-kit` | Moves into that folder. | Commands apply to the folder you are “in”. |
| `pnpm install` | Installs the kit’s small set of dev tools (e.g. git hooks). | Required once per clone. |

Then in Cursor: **File → Open Folder…** → select `starter-dev-kit`.

---

## Phase 2 — Plan your app (kickoff)

**When:** Before any app code. You need a written plan the kit can read.

**Where:** Prefer [docs/setup/README.md](docs/setup/README.md) — Claude Code, ChatGPT, or Cursor. Claude Code / ChatGPT do **not** require a kit clone first.

**What to do (Cursor):**

1. Open the **Project Kickoff** agent in Cursor, run `/kickoff`, **or**
2. Paste the contents of [docs/setup/code/cursor/cursor-kickoff.md](docs/setup/code/cursor/cursor-kickoff.md) into chat.

**Claude Code:** [docs/setup/code/claude-code/](docs/setup/code/claude-code/) — `/starter-dev-kickoff:kickoff ~/path/to/my-app`

**ChatGPT:** [docs/setup/chatgpt/](docs/setup/chatgpt/)

**Why:** Scaffold refuses to run until STACK + a brief exist. Planning first prevents building the wrong thing. Full MVE (`build_ready`) is required before protected features, not before the skeleton.

**Enough to scaffold (`pnpm buildproject` / `start-project`) when:**

- `docs/setup/_artifacts/STACK.md` exists (your tech stack choice)
- `docs/setup/_artifacts/project-brief/project-brief.md` has `status: draft` **or** `active`

**Ready for feature BUILD when:**

- Brief has `status: active`
- `docs/setup/_artifacts/kickoff-manifest.yaml` has `status: build_ready`
- Each must-have (P0) feature has a threat model file
- `docs/setup/_artifacts/rate-limits.yaml` exists

Details: [docs/setup/README.md](docs/setup/README.md) · [docs/setup/README.md — Step 4](docs/setup/README.md#step-4-plan-your-app-kickoff).

---

## Phase 3 — Create your app skeleton

**When:** STACK + brief draft\|active exist (Phase 2 scaffold gate).

**Where:** Kit folder, or app folder if the kit is already copied there.

### `pnpm help`

**What:** Prints a short reminder of what this repo is and what to do next.

**When:** You forgot whether this folder is the kit or your app.

```bash
pnpm help
```

---

### `pnpm buildproject` — the main “create my app” command

**What:** Copies governance files (rules, agents, docs, CI templates) and generates an empty app matching your `STACK.md` profile.

**When:** Once, after kickoff, to create your project.

**Same folder as the kit** (simplest):

```bash
pnpm buildproject
```

**Separate app folder** (keeps kit and app apart):

```bash
pnpm buildproject -- --app "$HOME/projects/my-app"
```

Then open `my-app` in Cursor for daily work.

| Flag | What it does | When to use it |
|------|----------------|----------------|
| `--dry-run` | Shows what would happen; writes nothing. | You want to preview before committing to files on disk. |
| `--force` | Allows scaffolding even if `src/` already exists. | You are intentionally re-bootstrapping and accept overwriting risk. |
| `--skip-install` | Skips copying kit files; only runs scaffold. | Governance kit is already in this folder. |
| `--setup-github-security` | After scaffold, configures GitHub if `gh` is logged in and `origin` exists. | Remote is already set up during buildproject. |
| `--skip-github-security` | Scaffold only; prints manual Step 5b instructions. | You have not created the GitHub repo yet. |
| `--help` | Lists all options. | You are unsure which flags apply. |

**Why:** One command replaces manually copying dozens of folders and running framework-specific setup.

---

### `pnpm bootstrap` — scaffold only

**What:** Creates the app skeleton from `STACK.md` without copying the kit again.

**When:** The kit is already in your project folder and you only need to (re)run the scaffold step.

```bash
pnpm bootstrap
```

| Flag | When to use it |
|------|----------------|
| `--dry-run` | Preview scaffold actions. |
| `--force` | `src/` already exists and you mean to proceed. |
| `--profile SLUG` | Override the profile in `STACK.md` (rare). |

**Why:** Faster than full `buildproject` when you already have `.cursor/`, `docs/`, etc.

---

## Phase 4 — Connect GitHub and lock it down (Step 5b)

**When:** Your app exists locally and you have created an empty repo on GitHub.

**Where:** Your **app folder** (must have `src/` and a git history).

```bash
git remote add origin https://github.com/<you>/<your-app>.git
git push -u origin main
pnpm setup:github-security
pnpm verify:github-security
```

| Command | What it does | Why | When |
|---------|----------------|-----|------|
| `git remote add origin …` | Links your local repo to GitHub. | So you can push code. | Once, when the GitHub repo exists. |
| `git push -u origin main` | Uploads your code. | GitHub settings scripts need a real remote. | Before `setup:github-security`. |
| `pnpm setup:github-security` | Turns on Dependabot, secret scanning, branch protection, required CI checks. | Stops direct pushes to `main` and catches vulnerabilities early. | After first push; re-run after first green CI if checks were missing. |
| `pnpm verify:github-security` | Checks GitHub actually has those settings. | Confirms setup worked. | After `setup`; again if CI reported missing checks. |

Full walkthrough: [github-repo-security-setup.md](docs/setup/_resources/guides/github-repo-security-setup.md).

---

## Phase 5 — Day-to-day development

**When:** You are building features (Step 6 onward).

**Where:** Always your **app folder** root (where your app’s `package.json` and `src/` live).

### Install dependencies

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `pnpm install` | Downloads all libraries listed in `package.json`. | First time in the app folder; after pulling changes that touched `pnpm-lock.yaml`. |
| `sfw pnpm install` | Same as above, with Socket Firewall checks. | **Recommended** default instead of plain `pnpm install`. |

---

### Run the app locally

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `pnpm dev` | Starts the local web server and runs a quick security preflight first. | Every day while coding; open the URL it prints (usually `http://localhost:5173`). |
| `pnpm dev:skip-preflight` | Starts the dev server only — skips preflight. | Preflight is slow or failing and you need to unblock yourself temporarily. |
| `pnpm build` | Builds a production-ready version of the app. | Before deploy; to confirm the app compiles. |
| `pnpm preview` | Serves the production build locally. | After `pnpm build`, to test production behavior on your machine. |

**Why preflight on `pnpm dev`:** Catches common security mistakes early (see [dev-security-preflight.md](docs/setup/_resources/guides/dev-security-preflight.md)). It does **not** replace a full pre-launch audit.

---

### Check code quality

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `pnpm check` | Checks TypeScript types without running the app. | Before a PR; when you changed types or props. |
| `pnpm check:watch` | Same, but re-runs as you save files. | Long type-fix sessions. |
| `pnpm lint` | Finds style and security issues ESLint knows about. | Before a PR. |
| `pnpm lint:fix` | Auto-fixes what ESLint can. | After `pnpm lint` reports fixable issues. |
| `pnpm format` | Reformats code with Prettier. | When formatting is messy or CI complains about style. |

---

### Run tests

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `pnpm test` | Runs automated unit/integration tests once. | Before a PR; after changing logic. |
| `pnpm test:watch` | Runs tests continuously while you code. | While writing or fixing tests. |
| `pnpm test:coverage` | Runs tests and reports which lines are covered. | When checking test thoroughness. |
| `pnpm test:e2e` | Runs browser tests (Playwright) for full user flows. | Before release; after changing critical journeys. |
| `pnpm test:a11y` | Runs accessibility checks in the browser. | After UI changes; before claiming WCAG compliance. |

---

### Security and dependency checks

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `pnpm audit` | Lists known vulnerabilities in your dependencies (high/critical). | Before a PR; regularly on `main`. |
| `pnpm audit:osv` | Same idea using OSV-Scanner (needs `osv-scanner` installed). | When you use OSV in CI and want local parity. |
| `bash scripts/run-gitleaks.sh detect` | Scans the whole repo for leaked secrets. | Before a PR; before launch. |
| `bash scripts/run-gitleaks.sh protect` | Scans only files you are about to commit. | Runs automatically via git hook; you can run manually to debug a blocked commit. |
| `pnpm approve-builds` | Approves pnpm “build scripts” for packages after lockfile changes. | When pnpm asks you to review install scripts after adding/updating deps. |

---

## Adding a new library to your app

**When:** You need a new npm package (e.g. a date library, chart library).

**Do not use** plain `pnpm add` for new direct dependencies. Use:

```bash
sfw pnpm add <package-name>
```

For dev-only tools (test utilities, types):

```bash
sfw pnpm add -D <package-name>
```

**Why:** Reduces risk of installing a compromised package. **When:** Any time you add a dependency you did not write yourself.

---

## Updating kit rules in an existing app

**When:** Your app was built months ago and you want newer `.cursor/rules`, agents, or CI workflows from upstream — **without** touching your `src/` or product docs.

**Where:** Your **app folder**.

```bash
git remote add starterkit https://github.com/hueylabs/starter-dev-kit.git   # once only
git fetch starterkit
bash scripts/sync-starterkit.sh              # preview — read the diff
bash scripts/sync-starterkit.sh --apply      # apply after you agree
```

| Step | Why |
|------|-----|
| Preview first | You see exactly what will change before files are overwritten. |
| `--apply` second | Only run when you are happy with the preview. |

Guide: [starterkit-sync.md](docs/setup/_resources/guides/starterkit-sync.md).

---

## Slash commands (Cursor chat)

**What:** One-keystroke workflows in `.cursor/commands/` — type `/` in Cursor chat to pick a command.

**When:** Anytime you would otherwise hunt through docs for the right agent sequence.

**Why:** Documented workflows only help if they are one keystroke away.

| Command | What it does | When to use |
|---------|--------------|-------------|
| `/kickoff` | Project kickoff interview → living artifacts | Before first `pnpm buildproject` (STACK + draft brief enough to scaffold) |
| `/new-feature` | Security-first BUILD — minimum or full agent path | Each P0 feature after `build_ready` |
| `/pre-launch-audit` | Pre-Launch Tri-Audit on staging | Before first public launch |
| `/release-check` | Release checklist + PR security gates | Before production merge |
| `/sync-kit` | Pull upstream kit governance | After app is shipped; kit updates |
| `/incident` | Incident Responder → runbooks | Active security incident or outage |
| `/retro` | REFLECT phase → kit improvements | After feature ships or sprint ends |

Files: [`.cursor/commands/`](.cursor/commands/)

---

## Cursor hooks (secret-leak guard)

**What:** `.cursor/hooks.json` runs Gitleaks on `git commit`, `git push`, and `git add` shell commands from the agent — blocks commits if staged secrets are detected.

**When:** Automatically when the AI runs git commands in Cursor. Complements Husky pre-commit (if installed).

**Why:** Husky is optional after bootstrap; this hook catches secrets even when Husky is not set up.

| Item | Detail |
|------|--------|
| Config | [`.cursor/hooks.json`](.cursor/hooks.json) |
| Script | [`.cursor/hooks/secret-leak-guard.sh`](.cursor/hooks/secret-leak-guard.sh) |
| Requires | `gitleaks` on PATH (`brew install gitleaks`) |
| Disable | Remove or edit `.cursor/hooks.json` in your project |

If Gitleaks is not installed, the hook asks for approval instead of blocking silently.

---

## Pre-launch audit (before real users)

**When:** Staging is deployed and you are close to first public launch.

**Quick path:** Type `/pre-launch-audit` in Cursor chat, or open **Pre-Launch Tri-Audit** agent directly.

**Where:** Cursor for the audit; terminal for report files and quick checks.

This is **not** one shell command — you use a **Cursor agent** to review the codebase read-only (no hacking, no legal advice, no posting on social media — the agents simulate those perspectives).

### Full tri-audit (recommended)

Open **Pre-Launch Tri-Audit** in Cursor, or paste:

```
Using the Pre-Launch Tri-Audit agent: run read-only pre-launch recon on this repo.
Target: [repo paths] and staging https://staging.<APP_DOMAIN> (dynamic PoCs only if I authorize staging).
Rules: no destructive actions, no cost-incurring API calls, synthetic data only.
Run RED-TEAM (Penetration Tester scoped read-only), LAWYER (Legal & Compliance Auditor), and COMPETITOR (Competitor Critic).
Save the combined report to docs/audits/pre-launch-YYYY-MM-DD.md from docs/audits/_template.md.
Rank findings by severity; list top 3 fix-before-launch items across all personas.
```

| Agent | What it checks | When to use alone |
|-------|----------------|-------------------|
| **Pre-Launch Tri-Audit** | Security + legal/compliance + embarrassing UX | Default before launch |
| **Penetration Tester** | Hacks, leaks, IDOR, paywall bypass | Security-only pass |
| **Legal & Compliance Auditor** | Privacy/terms, age gates, email consent | Compliance pass (not legal advice) |
| **Competitor Critic** | Broken flows, weak monetization, screenshot bait | Polish pass before marketing |

### Terminal helpers for the audit

```bash
cp docs/audits/_template.md docs/audits/pre-launch-$(date +%Y-%m-%d).md
cp docs/pentest-reports/_template.md docs/pentest-reports/app-$(date +%Y-%m-%d).md
bash scripts/run-gitleaks.sh detect
curl -sI https://staging.<APP_DOMAIN>/privacy | head -1
curl -sI https://staging.<APP_DOMAIN>/terms | head -1
```

| Command | Why |
|---------|-----|
| `cp docs/audits/…` | Creates today’s report file from the template. |
| `cp docs/pentest-reports/…` | Optional separate security report. |
| `gitleaks detect` | Catches committed secrets before launch. |
| `curl -sI …/privacy` | Quick check that your privacy page exists (HTTP 200). |
| `curl -sI …/terms` | Quick check that your terms page exists. |

Sign-off checklist: [release-checklist.mdc](.cursor/rules/release-checklist.mdc) (section **Legal & product readiness**).

---

## Git basics (saving and sharing your work)

| Command | What it does | When to use it |
|---------|----------------|----------------|
| `git status` | Shows which files changed. | Before every commit. |
| `git diff` | Shows the actual line changes. | Before every commit; during code review. |
| `gh pr create` | Opens a pull request on GitHub. | When your branch is ready for review (after tests pass). |

**Commit messages:** Use [Conventional Commits](.cursor/rules/git-and-pr.mdc) — e.g. `feat: add team invites`, `fix: validate email on signup`.

**Security bugs:** Report via [SECURITY.md](SECURITY.md) (private advisory), not a public GitHub issue.

---

## Quick copy-paste workflows

### Brand-new app (end to end)

```bash
git clone https://github.com/hueylabs/starter-dev-kit.git && cd starter-dev-kit
corepack enable && pnpm install
# In Cursor: complete Project Kickoff (Phase 2)
pnpm buildproject -- --app "$HOME/projects/my-app"
cd "$HOME/projects/my-app"
git init && git add . && git commit -m "chore: initial scaffold"
git remote add origin https://github.com/<you>/<repo>.git && git push -u origin main
pnpm setup:github-security && pnpm verify:github-security
sfw pnpm install && pnpm dev
```

### Typical coding day

```bash
pnpm dev
# ... edit code ...
pnpm check && pnpm lint && pnpm test
bash scripts/run-gitleaks.sh detect
gh pr create
```

### Week before launch

```bash
cp docs/audits/_template.md docs/audits/pre-launch-$(date +%Y-%m-%d).md
bash scripts/run-gitleaks.sh detect
# In Cursor: Pre-Launch Tri-Audit agent → fix Critical/High → release checklist
```

---

## What is not in this file

This guide is for **building and shipping your app**. It does not cover:

- Publishing the starter kit itself to npm (maintainer task)
- Developing the kit template repo
- Maintainer-only testing flags

Maintainers: see [CONTRIBUTING.md](CONTRIBUTING.md) and the maintainer clone section in [README.md](README.md#clone-and-develop-maintainers--developers).
