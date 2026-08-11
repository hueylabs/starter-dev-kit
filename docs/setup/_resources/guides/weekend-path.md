# Weekend path — get a running app fast

**Who:** Builders who want a local app running this weekend without reading the full handbook.

**What:** The shortest supported path from kit clone → `pnpm dev` on the **full** default scaffold.

**When:** First time using the kit; local experiment only. Prefer the full [setup README Steps 1–7](../../README.md) for a production-bound product.

**Why:** The kit is security-first. This page names what you can defer so you still get a dopamine hit of a running app — without skipping gates that the scripts actually enforce.

---

## Hard rule for this path

**Use profile `sveltekit-neon-kinde-do` only.** It is the only catalog profile that ships a full working baseline (routes, auth, rate limits, tests). Other profiles are lean/stub — you will not get a ready app after scaffold. See [profiles/README.md](../_resources/stack/profiles/README.md).

---

## Checklist (about 1–2 hours if vendors are ready)

### 1. Tools + kit (Steps 1–3)

Follow [setup README](../../README.md) Steps 1–3: Node 20+, pnpm, Git, Cursor; clone/open the kit.

### 2. Light kickoff (enough to scaffold)

Open **Project Kickoff** from the agent picker, or paste [cursor-kickoff.md](../../code/cursor/cursor-kickoff.md), or run `/kickoff`.

Tell the AI:

> Default stack `sveltekit-neon-kinde-do`. Write `STACK.md` and a **draft** brief for a small experiment. We will finish MVE before protected features.

**Done when:**

- `docs/setup/_artifacts/STACK.md` exists with profile `sveltekit-neon-kinde-do`
- `docs/setup/_artifacts/project-brief/project-brief.md` has `status: draft` **or** `active`

You do **not** need `build_ready`, threat models, or `rate-limits.yaml` to scaffold.

### 3. Scaffold

From the kit folder:

```bash
pnpm buildproject -- --app "$HOME/projects/my-weekend-app"
```

Or `pnpm buildproject` if the app lives in the same folder. Then open the **app** folder in Cursor.

**Done when:** You see `src/` and the command exits 0.

### 4. Env + vendors + `pnpm dev`

1. Copy `.env.example` → `.env` and fill placeholders (Kinde, Neon, Upstash per the scaffold README).
2. Install deps if needed (`sfw pnpm install` when using Socket Firewall).
3. From the **app** folder:

```bash
pnpm dev
```

Hit the health/example routes the scaffold documents. Stuck? [FAQ / troubleshooting](../_resources/faq.md).

### 5. What you can defer (with eyes open)

| Defer | Until | Risk if you skip forever |
|-------|--------|---------------------------|
| Manifest `build_ready` + P0 threat models | First **protected** feature (auth’d mutations, user data) | Agents/rules will push back; BUILD gate exists for a reason |
| Full AGENTS.md 0–11 | Auth, payments, multi-tenant, or public launch | Use [minimum agent path](../../AGENTS.md#minimum-agent-path) for small UI-only work |
| Step 5b GitHub security | Before a **public** remote or shared team repo | Fine for local-only; do not push secrets |
| Pre-Launch Tri-Audit | Before real users | Required for public launch — [setup Step 7](../README.md#step-7-ship-when-ready) |

Local-only experiment: you may skip Step 5b until you create a GitHub remote. Do **not** skip it once the repo is shared or public.

---

## After the weekend — graduate to the full path

1. Finish kickoff → brief `active`, threat models per P0, `rate-limits.yaml`, manifest `build_ready`.
2. Run [Step 5b](../README.md#step-5b-secure-your-github-repo).
3. Build features with `/new-feature` or the [minimum / full agent paths](../../AGENTS.md).
4. Before users: Step 7 + Tri-Audit.

Full ordered story: [setup/README.md](../../README.md) · Commands: [STARTER-KIT-COMMANDS.md](../../STARTER-KIT-COMMANDS.md) · FAQ: [faq.md](../_resources/faq.md).
