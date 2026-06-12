# Start here — new project setup

Follow the steps below **in order**. Each step tells you what to do, how to do it, and how you know you are done.

**Command reference:** When you need copy-paste terminal commands, use [STARTER-KIT-COMMANDS.md](../../STARTER-KIT-COMMANDS.md) alongside this guide.

**Big picture:** get tools → get the kit → plan your app (kickoff) → scaffold → secure GitHub → build features → ship.

### What’s in the kit (you do not pick these by hand)

When you run `pnpm buildproject` (Step 5), the kit copies two folders into your project:

| What | Where | Plain meaning |
|------|--------|----------------|
| **38 agents** | `.cursor/agents/` | Specialists you **call when needed** — e.g. Route Scaffolder, Test Writer, Security Auditor |
| **24 rules** | `.cursor/rules/` | Standards the AI **follows automatically** — security, TypeScript, testing, git, etc. |
| **7 slash commands** | `.cursor/commands/` | One-keystroke workflows — `/kickoff`, `/new-feature`, `/pre-launch-audit`, etc. |
| **Stack profile** | `.cursor/rules/stacks/` | Extra rules for *your* stack (from `STACK.md`) — auth SDK, rate limits, hosting |

**You do not need to read all 38 agents or 24 rules on Day 1.** Step 4 uses **Project Kickoff**; Step 6 uses a short agent list per feature. Full catalogs: [AGENTS.md](../../AGENTS.md) · [Rules quick reference](../../README.md#cursor-rules--quick-reference) · [Slash commands](../../STARTER-KIT-COMMANDS.md#slash-commands-cursor-chat).

| Step | Task | You are done when… |
|------|------|---------------------|
| [1](#step-1-install-your-tools) | Install your tools | `node -v` and `pnpm -v` work |
| [2](#step-2-get-the-starter-kit) | Get the starter kit | You have a `starter-dev-kit` folder on disk |
| [3](#step-3-open-the-folder-in-cursor) | Open the folder in Cursor | You see the project files in the sidebar |
| [4](#step-4-plan-your-app-kickoff) | Plan your app (kickoff) | Kickoff checklist passes (see Step 4) |
| [5](#step-5-create-your-app-skeleton) | Create your app skeleton | `pnpm buildproject` finishes without errors |
| [5b](#step-5b-secure-your-github-repo) | Secure your GitHub repo | `pnpm verify:github-security` passes |
| [6](#step-6-build-your-features) | Build your features | P0 features work locally |
| [7](#step-7-ship-when-ready) | Ship when ready | Pre-launch checklist complete |

**Using Claude instead of Cursor for kickoff?** [kickoff-orchestrator](kickoff/skills/kickoff-orchestrator/SKILL.md) · **Full runbook:** [guides/project-kickoff.md](guides/project-kickoff.md)

---

## Step 1: Install your tools

**Goal:** Install the four tools this kit needs before you write any code.

| Tool | Why you need it |
|------|-----------------|
| **Node.js** (v20+) | Runs setup commands and your app’s dev server |
| **pnpm** | Installs libraries and runs `buildproject` |
| **Git** | Saves your code; used to download the kit |
| **Cursor** | AI editor where kickoff and BUILD happen |

You do **not** need to pick a database, auth provider, or hosting yet — kickoff (Step 4) helps with that.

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

**Goal:** Answer *what* you are building before any app code exists. Kickoff saves planning files under **`docs/setup/artifacts/`** — see [artifacts/README.md](artifacts/README.md) for what each file does and when to edit it.

### What to do

1. In Cursor, open the **Project Kickoff** agent  
   — or paste [cursor-kickoff.md](kickoff/prompts/cursor-kickoff.md) into chat
2. Answer the agent’s questions (product idea, users, MVP features, tech preferences)
3. Review the files it creates under `docs/setup/artifacts/`
4. When you agree with the plan, set the brief to **`status: active`** (the agent usually does this with you)

**Prefer Claude?** Use the [kickoff-orchestrator](kickoff/skills/kickoff-orchestrator/SKILL.md) skill instead — same outputs.

### What kickoff creates

| File | What it is |
|------|------------|
| `artifacts/project-brief/project-brief.md` | Your living spec — goals, users, features |
| `artifacts/STACK.md` | Your stack — framework, database, auth, hosting |
| `artifacts/kickoff-manifest.yaml` | Checklist that kickoff is complete |
| `artifacts/rate-limits.yaml` | API abuse limits |
| `artifacts/threat-models/<name>.md` | Security notes per must-have feature |
| `artifacts/plans/<project>-build-plan.md` | Order to build features in Step 6 |

You do not write these from scratch — kickoff generates them; you review and approve.

### Done when (all must be true)

| Check | Meaning |
|-------|---------|
| Brief → `status: active` | Plan is finalized |
| Manifest → `status: build_ready` | All required kickoff files exist |
| Threat model for **each P0 feature** | One security doc per must-have MVP feature |
| `STACK.md` exists | Tech stack is chosen |

**P0** = must-have for your first release (MVP). **P1/P2** = later.

**Example brief:** [example-team-tasks.md](artifacts/project-brief/example-team-tasks.md)

**Done with Step 4 when:** All four checks above pass. Then go to Step 5.

---

## Step 5: Create your app skeleton

**Goal:** Run **one command** that copies the governance kit (rules, agents, docs) and creates your empty app structure — **only if Step 4 is complete**.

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
2. Checks kickoff is complete — **stops with a to-do list if not**
3. Creates your app skeleton from the profile in `STACK.md`

After this, Cursor’s AI in your project already follows the rules; you invoke agents from the agent picker when a task needs a specialist.

`npm run buildproject` works the same if you use npm instead of pnpm.

### If it stops with errors

It lists what is missing from Step 4. Go back to kickoff, fix the gap, run `pnpm buildproject` again.

**Done with Step 5 when:** The command finishes successfully and you see app folders (e.g. `src/`) in your project.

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

Full guide: [guides/github-repo-security-setup.md](guides/github-repo-security-setup.md)

**Done with Step 5b when:** `pnpm verify:github-security` passes. Then go to Step 6.

---

## Step 6: Build your features

**Goal:** Implement your **P0** (MVP) features — login, pages, APIs, etc.

### What to do

1. Open your generated plan: `docs/setup/artifacts/plans/<project>-build-plan.md`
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

Step 6 uses **11 agents per feature** (the security-first path). The kit has **38 agents** total — use others when needed (e.g. **Component Library Builder** for UI, **Penetration Tester** before launch). Full list: [AGENTS.md](../../AGENTS.md) · [`.cursor/agents/README.md`](../../.cursor/agents/README.md) · Guardrails: [kickoff/guardrails.md](kickoff/guardrails.md)

### Also do in parallel (does not block Step 6)

- [Vendor accounts](guides/project-kickoff.md#6-third-party-services) — Neon, Kinde, Vercel, etc. per `STACK.md`
- [Dev preflight](guides/dev-security-preflight.md) — local security checks once code exists

**Done with Step 6 when:** P0 features run locally (`pnpm dev` or whatever your stack uses) and tests pass.

---

## Step 7: Ship when ready

**Goal:** Pass security and launch checks before real users.

Use the [pre-launch checklist](guides/project-kickoff.md#10-before-first-user--public-launch) in the full runbook. **Default:** run [**Pre-Launch Tri-Audit**](../../.cursor/agents/pre-launch-tri-audit.md) on staging and file `docs/audits/pre-launch-YYYY-MM-DD.md` ([template](../audits/_template.md)). Use [**Penetration Tester**](../../.cursor/agents/penetration-tester.md) alone only when you need security-only review.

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
| **Artifacts** | Files kickoff generates under `artifacts/` |
| **Profile / stack** | Preset combo of framework + database + auth + hosting (e.g. SvelteKit + Neon + Kinde). Picks scaffold pack, env vars, and stack-specific rules. |
| **Scaffold** | Empty starter app created by Step 5 (`pnpm buildproject`) — not your features yet |
| **Snippet** | Copy-paste security patterns for your stack; agents use them when scaffolding routes |
| **Step 5b** | GitHub repo security — `pnpm setup:github-security` after push |
| **P0 / P1 / P2** | Feature priority — P0 = MVP must-haves |
| **`active` (brief)** | Brief is reviewed and binding — decisions in the registry are locked unless you explicitly change them |
| **`build_ready` (manifest)** | All planning gates passed — safe to run `pnpm buildproject`. Order: brief **active** → threat models per P0 → manifest **build_ready** |
| **Manifest** | `kickoff-manifest.yaml` — tracks kickoff progress and must say `build_ready` before Step 5 |
| **MVE** | Minimum Viable Evidence — checklist that must pass before manifest can be `build_ready` |
| **Threat model** | Security doc per major feature (STRIDE analysis) |
| **STRIDE** | Threat categories: **S**poofing, **T**ampering, **R**epudiation, **I**nformation disclosure, **D**enial of service, **E**levation of privilege |
| **Agent** | Specialized Cursor AI helper you open on purpose (Route Scaffolder, Test Writer, etc.) |
| **BUILD** | Step 6 — implementing real features (capital B = phase name). Not the same as bootstrap/scaffold. |
| **Bootstrap** | Creates empty app files from your stack profile. Usually runs inside `pnpm buildproject`. |
| **`D-xxx`** | Decision ID in the brief — a binding choice (e.g. D-003: use Kinde for auth) |
| **`Q-xxx`** | Open question — unresolved; if `Blocks: yes`, must resolve before BUILD on that scope |
| **`A-xxx`** | Assumption — believed true but not verified |
| **`G-xxx`** | Guardrail ID — security rule the kit enforces (see [guardrails.md](kickoff/guardrails.md)) |
| **Guardrails** | Security rules referenced by ID; traceable across brief, agents, and CI |
| **IDOR** | Insecure Direct Object Reference — accessing someone else's data by guessing an ID without an ownership check |
| **RTO / RPO** | Recovery Time Objective (how fast to restore) / Recovery Point Objective (how much data loss is acceptable) |
| **Slash command** | One-keystroke Cursor workflow in `.cursor/commands/` — type `/` in chat (e.g. `/kickoff`, `/new-feature`) |
| **Idempotency** | Safe to run twice — duplicate webhook or retry must not double-charge or duplicate side effects |
| **Post-mortem** | Blameless incident review — timeline, root cause, action items (within 48h of resolution) |
| **PCI** | Payment Card Industry rules — never store card numbers in your app; use Stripe Checkout/Elements |

### Folder layout

```
docs/setup/
├── README.md              ← you are here
├── kickoff/               ← kickoff prompts and skills
├── stack/                 ← stack examples and profile catalog
├── artifacts/             ← YOUR generated files (Step 4)
│   ├── project-brief/
│   ├── threat-models/
│   ├── plans/
│   ├── STACK.md
│   ├── kickoff-manifest.yaml
│   └── rate-limits.yaml
└── guides/                ← longer how-to docs
```

| Folder | Purpose |
|--------|---------|
| [kickoff/](kickoff/) | Guardrails, bundle contract, Claude skills, Cursor prompt |
| [stack/](stack/) | Profile catalog, `STACK.md.example`, rate-limit template |
| [artifacts/](artifacts/) | Generated brief, STACK, manifest, threat models, plans |
| [guides/](guides/) | GitHub, vendors, preflight, sync, full kickoff checklist |

Kickoff contract: [kickoff-output-bundle.md](kickoff/kickoff-output-bundle.md) · Stack profiles: [stack/profiles/README.md](stack/profiles/README.md)

### Maintainer / advanced

| Topic | Command or link |
|-------|-----------------|
| Scaffold only (kit already copied) | `pnpm bootstrap` |
| Preview scaffold without kickoff | `pnpm buildproject -- --dry-run --skip-kickoff-gate --app /path/to/app` |
| Rules/docs only, no app | `governance-only` profile — skip scaffold |
| Sync kit updates later | [guides/starterkit-sync.md](guides/starterkit-sync.md) |
| App bootstrap agent | [app-bootstrap](kickoff/skills/app-bootstrap/SKILL.md) |

### What's next

| Need | Where |
|------|--------|
| All documentation | [docs/README.md](../README.md) |
| Kit overview | [README.md](../../README.md) |
| Agents | [AGENTS.md](../../AGENTS.md) |
| Full kickoff runbook | [guides/project-kickoff.md](guides/project-kickoff.md) |
