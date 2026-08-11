# Start here — new project setup

**Plan the app first.** Pick how you run kickoff:

| Channel | Guide |
|---------|--------|
| **Claude.ai** — chat / Project; you save files | [claude/](claude/) |
| **ChatGPT** — Custom GPT or Project; you save files | [chatgpt/](chatgpt/) |
| **AI IDE** — Cursor or Claude Code | [code/](code/) |

Claude.ai, ChatGPT, and Claude Code do **not** require cloning the kit before the interview. Cursor usually starts from a kit clone.

**Done when (scaffold):** `STACK.md` + brief `draft` or `active` under your **project root**.  
**Done when (feature BUILD):** brief `active`, manifest `build_ready`, threat model per P0, `rate-limits.yaml`, BUILD plan.

Then follow Steps 1–7 below for tools, scaffold, GitHub, and ship (skip ahead if kickoff already wrote artifacts).

**Command reference:** [STARTER-KIT-COMMANDS.md](../../STARTER-KIT-COMMANDS.md) · **Weekend path:** [_resources/guides/weekend-path.md](_resources/guides/weekend-path.md) · **Stuck?** [_resources/faq.md](_resources/faq.md) · **Full runbook:** [_resources/guides/project-kickoff.md](_resources/guides/project-kickoff.md)

### What’s in the kit (you do not pick these by hand)

When you run `pnpm buildproject` (Step 5), the kit copies two folders into your project:

| What | Where | Plain meaning |
|------|--------|----------------|
| **38 agents** | `.cursor/agents/` | Specialists you **call when needed** — e.g. Route Scaffolder, Test Writer, Security Auditor |
| **24 rules** | `.cursor/rules/` | Standards the AI **follows automatically** — security, TypeScript, testing, git, etc. |
| **7 slash commands** | `.cursor/commands/` | One-keystroke workflows — `/kickoff`, `/new-feature`, `/pre-launch-audit`, etc. |
| **Stack profile** | `.cursor/rules/stacks/` | Extra rules for *your* stack (from `STACK.md`) — auth SDK, rate limits, hosting |

**You do not need to read all 38 agents or 24 rules on Day 1.** Kickoff uses your chosen channel; Step 6 uses a short agent list per feature. Full catalogs: [AGENTS.md](../../AGENTS.md) · [Rules quick reference](../../README.md#cursor-rules--quick-reference) · [Slash commands](../../STARTER-KIT-COMMANDS.md#slash-commands-cursor-chat).

| Step | Task | You are done when… |
|------|------|---------------------|
| [1](#step-1-install-your-tools) | Install your tools | `node -v` and `pnpm -v` work |
| [2](#step-2-get-the-starter-kit) | Get the starter kit | You have a `starter-dev-kit` folder on disk (Cursor path; optional for Claude Code until scaffold) |
| [3](#step-3-open-the-folder-in-cursor) | Open the folder in Cursor | You see the project files in the sidebar (Cursor path) |
| [4](#step-4-plan-your-app-kickoff) | Plan your app (kickoff) | Kickoff checklist passes (see Step 4) |
| [5](#step-5-create-your-app-skeleton) | Create your app skeleton | `pnpm buildproject` finishes without errors |
| [5b](#step-5b-secure-your-github-repo) | Secure your GitHub repo | `pnpm verify:github-security` passes |
| [6](#step-6-build-your-features) | Build your features | P0 features work locally |
| [7](#step-7-ship-when-ready) | Ship when ready | Pre-launch checklist complete |

---

## Step 1: Install your tools

**Goal:** Install the four tools this kit needs before you write any code.

| Tool | Why you need it |
|------|-----------------|
| **Node.js** (v20+) | Runs setup commands and your app’s dev server |
| **pnpm** | Installs libraries and runs `buildproject` |
| **Git** | Saves your code; used to download the kit |
| **Cursor** *or* **Claude Code** | AI where kickoff and BUILD happen (ChatGPT for interview only) |

You do **not** need to pick a database, auth provider, or hosting yet — kickoff helps with that. If you use Claude Code or ChatGPT for kickoff, install Cursor only if that is your BUILD editor.

### 1a. Install Node.js

Node runs JavaScript on your computer (not in a browser). Without it, terminal commands like `pnpm buildproject` will not work.

**Check if you already have it:**

```bash
node -v
```

You want `v20.x.x` or higher. If you see “command not found” or a number below 20, install:

| Platform | Easiest install |
|----------|-----------------|
| **macOS** | [nodejs.org](https://nodejs.org/) → download **LTS** → run the `.pkg` → quit and reopen Cursor |
| **Windows** | [nodejs.org](https://nodejs.org/) → download **LTS** → run installer (keep “Add to PATH” checked) → restart Cursor |
| **Linux** | [nodejs.org](https://nodejs.org/) binaries or your distro’s package manager |

Run `node -v` again to confirm.

### 1b. Install pnpm

pnpm comes **after** Node. `npm` is included with Node — you do not install npm separately.

```bash
npm install -g pnpm
pnpm -v
```

### 1c. Install Git and Cursor

- **Git:** [git-scm.com/downloads](https://git-scm.com/downloads)
- **Cursor:** [cursor.com](https://cursor.com)

**Done with Step 1 when:** `node -v` shows v20+, `pnpm -v` prints a version, Git and Cursor are installed.

---

## Step 2: Get the starter kit

**Goal:** Copy the starter kit from GitHub onto your computer.

Pick **one** method:

| Method | Best for |
|--------|----------|
| **Git clone** (recommended) | Real projects — you will use Git anyway |
| **Download ZIP** | Quick try only — harder to update later |

### Recommended — clone with Git

Open Terminal (or Cursor’s terminal later) and run:

```bash
cd ~/projects          # or any folder where you keep code
git clone https://github.com/hueylabs/starter-dev-kit.git
cd starter-dev-kit
```

You now have a folder named **`starter-dev-kit`**. That folder *is* the kit — a collection of files on your disk, not a website you log into.

### Alternative — download ZIP

1. Go to [github.com/hueylabs/starter-dev-kit](https://github.com/hueylabs/starter-dev-kit)
2. Click **Code** → **Download ZIP**
3. Unzip it somewhere you will remember (e.g. `~/projects/starter-dev-kit`)

**Already have the folder?** (teammate shared it, etc.) Skip to Step 3.

**Done with Step 2 when:** You know the full path to your kit folder (e.g. `~/projects/starter-dev-kit`).

---

## Step 3: Open the folder in Cursor

**Goal:** Open the kit so Cursor can run agents and terminal commands for you.

1. Open **Cursor**
2. **File → Open Folder…**
3. Select your **`starter-dev-kit`** folder (the one from Step 2)
4. Open the terminal: **View → Terminal**

**Done with Step 3 when:** You see project files in the left sidebar and a terminal panel at the bottom.

---

## Step 4: Plan your app (kickoff)

**Goal:** Answer *what* you are building before any app code exists. Kickoff saves planning files under **`docs/setup/_artifacts/`** — see [_artifacts/README.md](_artifacts/README.md).

**Preferred entry:** pick a channel at the [top of this page](#start-here--new-project-setup) — [claude/](claude/), [chatgpt/](chatgpt/), or [code/](code/).

### What to do (Cursor path)

1. In Cursor, open the **Project Kickoff** agent, run `/kickoff`, or paste [code/cursor/cursor-kickoff.md](code/cursor/cursor-kickoff.md) into chat
2. Answer the agent’s questions (product idea, users, MVP features, tech preferences)
3. Review the files it creates under `docs/setup/_artifacts/`
4. When you agree with the plan, set the brief to **`status: active`** (the agent usually does this with you)

**Claude Code:** [code/claude-code/](code/claude-code/) · **Claude.ai:** [claude/](claude/) · **ChatGPT:** [chatgpt/](chatgpt/)

### What kickoff creates

| File | What it is |
|------|------------|
| `_artifacts/project-brief/project-brief.md` | Your living spec — goals, users, features |
| `_artifacts/STACK.md` | Your stack — framework, database, auth, hosting |
| `_artifacts/kickoff-manifest.yaml` | Checklist that kickoff is complete |
| `_artifacts/rate-limits.yaml` | API abuse limits |
| `_artifacts/threat-models/<name>.md` | Security notes per must-have feature |
| `_artifacts/plans/<project>-build-plan.md` | Order to build features in Step 6 |

You do not write these from scratch — kickoff generates them; you review and approve.

### Done when — scaffold (Step 5) vs feature BUILD (Step 6)

**Enough to create the skeleton (Step 5):**

| Check | Meaning |
|-------|---------|
| `STACK.md` exists | Tech stack / profile chosen |
| Brief exists with `status: draft` **or** `active` | You have started product planning |

You can bootstrap with a draft brief + STACK. Complete threat models, rate-limits, and `build_ready` before the first protected feature.

**Required before feature BUILD (Step 6 / AGENTS 0–11):**

| Check | Meaning |
|-------|---------|
| Brief → `status: active` | Plan is finalized |
| Manifest → `status: build_ready` | Full kickoff MVE passed |
| Threat model for **each P0 feature** | STRIDE headers present (Category, Mitigation, Residual) — gate checks headers, not prose quality |
| `rate-limits.yaml` exists | Copy from example and fill tiers (gate checks file presence) |
| `STACK.md` exists | Tech stack is chosen |

**P0** = must-have for your first release (MVP). **P1/P2** = later.

**Example brief:** [example-team-tasks.md](_artifacts/project-brief/example-team-tasks.md)

**Done with Step 4 for scaffolding when:** STACK + brief (draft or active). Continue kickoff to `build_ready` before implementing auth’d routes.

---

## Step 5: Create your app skeleton

**Goal:** Run **one command** that copies the governance kit (rules, agents, docs) and creates your empty app structure — after STACK + a draft/active brief exist.

**Command details:** [STARTER-KIT-COMMANDS.md — Phase 3](../../STARTER-KIT-COMMANDS.md#phase-3--create-your-app-skeleton)

### What to do

In Cursor’s terminal (**View → Terminal**), from the kit folder:

**If your app will live in this same folder** (simplest):

```bash
pnpm buildproject
```

**If your app should live in a different folder** (e.g. `~/projects/my-saas`):

```bash
pnpm buildproject -- --app "$HOME/projects/my-saas"
```

Then **File → Open Folder…** → open **my-saas** for Step 6.

**Prefer not to use the terminal?** Ask the **Project Kickoff** or **app-bootstrap** agent: *“Run buildproject when kickoff is complete.”*

### What this command does

1. Copies **`.cursor/`** (38 agents + 24 rules + 7 commands), **`.github/`**, **`docs/`**, **`scripts/`**, and other governance files
2. Checks the **scaffold** kickoff gate (STACK + brief draft|active) — **stops if missing**
3. Creates your app skeleton from the profile in `STACK.md`

Complete threat models, `rate-limits.yaml`, and manifest `build_ready` before implementing protected features (BUILD gate).

After this, Cursor’s AI in your project already follows the rules; you invoke agents from the agent picker when a task needs a specialist.

`npm run buildproject` works the same if you use npm instead of pnpm.

### If it stops with errors

It lists what is missing from Step 4. Go back to kickoff, fix the gap, run `pnpm buildproject` again.

**Done with Step 5 when:** The command finishes successfully and you see app folders (e.g. `src/`) in your project.

> **Full vs stub — read this.** Only **`sveltekit-neon-kinde-do`** ships a full working baseline (routes, auth, rate limits, tests already wired). Every other catalog profile is a **lean/stub** scaffold: framework CLI + security rules/docs, but **you still wire auth, DB, and routes yourself**. Want `pnpm dev` with a real baseline this weekend? Choose `sveltekit-neon-kinde-do` at kickoff — [weekend-path.md](_resources/guides/weekend-path.md) · [profiles/README.md](_resources/stack/profiles/README.md). `buildproject` also prints a stub warning when the chosen profile is not `maturity: full`.

`buildproject` prints **Step 5b** instructions when bootstrap completes.

---

## Step 5b: Secure your GitHub repo

**Goal:** Connect your project to GitHub and protect `main` before you start building features (Step 6).

### What to do

1. **Create a GitHub repo** for your app (empty — no README if you already have local commits).
2. **Link and push** from your app folder:

```bash
git remote add origin https://github.com/<you>/<your-app>.git
git push -u origin main
```

3. **Authenticate** GitHub CLI (one-time):

```bash
brew install gh    # if needed
gh auth login
```

4. **Apply repo security** (auto-detects **app** profile when `src/` exists):

```bash
pnpm setup:github-security
pnpm verify:github-security
```

**Auto-apply during Step 5** (when remote + `gh` are already ready):

```bash
pnpm buildproject -- --setup-github-security
```

5. **After the first green CI run** on `main` or a PR, run setup again if verify reports missing checks (`Quality Gates`, `Supply Chain`, `Build`):

```bash
pnpm setup:github-security
pnpm verify:github-security
```

### What this configures

- Dependabot alerts and security updates
- Secret scanning and push protection (when your GitHub plan allows)
- Branch protection on `main` — PR required, admin bypass off, CI checks enforced
- **App profile** checks: `Secret Scan (Gitleaks)`, `Analyze`, `Quality Gates`, `Supply Chain`, `Build`

Full guide: [guides/github-repo-security-setup.md](_resources/guides/github-repo-security-setup.md)

**Done with Step 5b when:** `pnpm verify:github-security` passes. Then go to Step 6.

---

## Step 6: Build your features

**Goal:** Implement your **P0** (MVP) features — login, pages, APIs, etc.

### What to do

1. Open your generated plan: `docs/setup/_artifacts/plans/<project>-build-plan.md`
2. For **each P0 feature**, use Cursor agents in this order:

| Order | Agent | What it does |
|-------|--------|--------------|
| 1 | **Threat Modeller** | Security analysis (if not done at kickoff) |
| 2 | **DB Architect** | Database tables and migrations |
| 3 | **Secrets & Environment Guardian** | Env vars in `.env.example` |
| 4 | **Route Scaffolder** | Routes and forms with validation |
| 5 | **LLM Security Specialist** | Only if the feature uses AI APIs |
| 6 | **Auth specialist** | Login and permissions (per `STACK.md`) |
| 7 | **Rate Limiter** | Abuse limits from `rate-limits.yaml` |
| 8 | **Input Validation Enforcer** | Zod schemas at data boundaries |
| 9 | **Row Level Security** | Multi-tenant data isolation |
| 10 | **Test Writer** | Tests for auth, validation, limits |
| 11 | **Security Auditor** | Review before you merge |

**How:** Open an agent from Cursor’s agent picker, name the P0 feature, and point it at your brief and threat model paths.

Step 6 uses **11 agents per feature** (the security-first path). The kit has **38 agents** total — use others when needed (e.g. **Component Library Builder** for UI, **Penetration Tester** before launch). Full list: [AGENTS.md](../../AGENTS.md) · [`.cursor/agents/README.md`](../../.cursor/agents/README.md) · Guardrails: [source/guardrails.md](_resources/source/guardrails.md)

### Also do in parallel (does not block Step 6)

- [Vendor accounts](_resources/guides/project-kickoff.md#6-third-party-services) — Neon, Kinde, Vercel, etc. per `STACK.md`
- [Dev preflight](_resources/guides/dev-security-preflight.md) — local security checks once code exists

**Done with Step 6 when:** P0 features run locally (`pnpm dev` or whatever your stack uses) and tests pass.

---

## Step 7: Ship when ready

**Goal:** Pass security and launch checks before real users.

Use the [pre-launch checklist](_resources/guides/project-kickoff.md#10-before-first-user--public-launch) in the full runbook. **Default:** run [**Pre-Launch Tri-Audit**](../../.cursor/agents/pre-launch-tri-audit.md) on staging and file `docs/audits/pre-launch-YYYY-MM-DD.md` ([template](../audits/_template.md)). Use [**Penetration Tester**](../../.cursor/agents/penetration-tester.md) alone only when you need security-only review.

**Done with Step 7 when:** Staging is deployed, tri-audit (or pentest) is complete, and you are ready for production.

---

## Reference

### Rules vs agents (when to care)

| | **Rules** (24 topic files) | **Agents** (38 specialists) |
|--|----------------------|------------------------------|
| **What** | Coding standards baked into every chat | Task-focused helpers you open on purpose |
| **Where** | `.cursor/rules/` | `.cursor/agents/` |
| **When** | Always on (security, completeness, TypeScript) | When you start a task — kickoff, schema, routes, tests |
| **You** | Review occasionally; rarely edit | Pick from the agent menu or `@` mention |
| **Catalog** | [README — Cursor Rules](../../README.md#cursor-rules--quick-reference) | [AGENTS.md](../../AGENTS.md) · [agents README](../../.cursor/agents/README.md) |

**Always-on rules** include `builder-ethos`, `security-core`, and `project-kickoff`. **Context rules** activate when you edit matching files (e.g. `typescript.mdc` for `.ts` files). Your **stack profile** rule activates on app code paths per `STACK.md`.

### Glossary

| Term | Plain meaning |
|------|----------------|
| **Governance kit** | Rules, agents, and docs that steer AI-assisted development safely |
| **Kickoff** | Planning chat before app code — Step 4 |
| **Artifacts** | Files kickoff generates under `_artifacts/` |
| **Profile / stack** | Preset combo of framework + database + auth + hosting (e.g. SvelteKit + Neon + Kinde). Picks scaffold pack, env vars, and stack-specific rules. |
| **Scaffold** | Empty starter app created by Step 5 (`pnpm buildproject`) — not your features yet |
| **Snippet** | Copy-paste security patterns for your stack; agents use them when scaffolding routes |
| **Step 5b** | GitHub repo security — `pnpm setup:github-security` after push |
| **P0 / P1 / P2** | Feature priority — P0 = MVP must-haves |
| **`active` (brief)** | Brief is reviewed and binding — decisions in the registry are locked unless you explicitly change them |
| **`build_ready` (manifest)** | Full planning gates passed — safe to implement protected features (Step 6). Scaffold (Step 5) only needs STACK + brief draft\|active |
| **Manifest** | `kickoff-manifest.yaml` — tracks kickoff progress; set `build_ready` before feature BUILD |
| **MVE** | Minimum Viable Evidence — checklist that must pass before manifest can be `build_ready` |
| **Threat model** | Security doc per major feature (STRIDE analysis) |
| **STRIDE** | Threat categories: **S**poofing, **T**ampering, **R**epudiation, **I**nformation disclosure, **D**enial of service, **E**levation of privilege |
| **Agent** | Specialized Cursor AI helper you open on purpose (Route Scaffolder, Test Writer, etc.) |
| **BUILD** | Step 6 — implementing real features (capital B = phase name). Not the same as bootstrap/scaffold. |
| **Bootstrap** | Creates empty app files from your stack profile. Usually runs inside `pnpm buildproject`. |
| **`D-xxx`** | Decision ID in the brief — a binding choice (e.g. D-003: use Kinde for auth) |
| **`Q-xxx`** | Open question — unresolved; if `Blocks: yes`, must resolve before BUILD on that scope |
| **`A-xxx`** | Assumption — believed true but not verified |
| **`G-xxx`** | Guardrail ID — security rule the kit enforces (see [guardrails.md](_resources/source/guardrails.md)) |
| **Guardrails** | Security rules referenced by ID; traceable across brief, agents, and CI |
| **IDOR** | Insecure Direct Object Reference — accessing someone else's data by guessing an ID without an ownership check |
| **RLS** | Row Level Security — database policies that restrict which rows a role can see or change (defence-in-depth with app authz) |
| **ADR** | Architecture Decision Record — dated doc in `docs/decisions/` for a significant technical choice; link from brief `D-xxx` rows |
| **sfw** | Socket Firewall — CLI that wraps package installs to block malware/supply-chain risk (`sfw pnpm add`); see [guides/socket-firewall.md](_resources/guides/socket-firewall.md) |
| **RTO / RPO** | Recovery Time Objective (how fast to restore) / Recovery Point Objective (how much data loss is acceptable) |
| **Slash command** | One-keystroke Cursor workflow in `.cursor/commands/` — type `/` in chat (e.g. `/kickoff`, `/new-feature`) |
| **Idempotency** | Safe to run twice — duplicate webhook or retry must not double-charge or duplicate side effects |
| **Post-mortem** | Blameless incident review — timeline, root cause, action items (within 48h of resolution) |
| **PCI** | Payment Card Industry rules — never store card numbers in your app; use Stripe Checkout/Elements |

### Folder layout

```
docs/setup/
├── README.md              ← you are here — pick a channel
├── claude/                ← Claude.ai
├── chatgpt/               ← ChatGPT
├── code/                  ← Cursor + Claude Code
├── _artifacts/            ← YOUR generated kickoff files
└── _resources/            ← everything else (guides, stack, FAQ, source)
```

| Path | Purpose |
|------|---------|
| [claude/](claude/) | Claude.ai kickoff |
| [chatgpt/](chatgpt/) | ChatGPT kickoff |
| [code/](code/) | AI IDEs (Cursor + Claude Code plugin) |
| [_artifacts/](_artifacts/) | Brief, STACK, manifest, threat models, plans (outputs) |
| [_resources/](_resources/) | Guides, stack profiles/scaffolds, FAQ — not a start channel |

**Maintainers:** [_resources/source/](_resources/source/) · [_resources/maintaining-distributions.md](_resources/maintaining-distributions.md)

Kickoff contract: [_resources/source/kickoff-output-bundle.md](_resources/source/kickoff-output-bundle.md) · Stack profiles: [_resources/stack/profiles/README.md](_resources/stack/profiles/README.md)

### Maintainer / advanced

| Topic | Command or link |
|-------|-----------------|
| Scaffold only (kit already copied) | `pnpm bootstrap` |
| Preview scaffold without kickoff | `pnpm buildproject -- --dry-run --skip-kickoff-gate --app /path/to/app` |
| Rules/docs only, no app | `governance-only` profile — skip scaffold |
| Sync kit updates later | [_resources/guides/starterkit-sync.md](_resources/guides/starterkit-sync.md) |
| Sync channel packs | [_resources/maintaining-distributions.md](_resources/maintaining-distributions.md) |
| App bootstrap skill | [_resources/source/skills/app-bootstrap/SKILL.md](_resources/source/skills/app-bootstrap/SKILL.md) |

### What's next

| Need | Where |
|------|--------|
| All documentation | [docs/README.md](../README.md) |
| Kit overview | [README.md](../../README.md) |
| Agents | [AGENTS.md](../../AGENTS.md) |
| Full kickoff runbook | [guides/project-kickoff.md](_resources/guides/project-kickoff.md) |
