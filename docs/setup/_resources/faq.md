# FAQ and troubleshooting

**Who:** Anyone stuck mid-setup or mid-scaffold.

**What:** Short answers to common questions, plus an error → fix matrix.

**When:** Gate failed, `pnpm dev` broken, wrong profile, or Cursor not following the kit.

**Why:** Process docs explain the happy path; this page is for recovery.

Related: [Weekend path](guides/weekend-path.md) · [Setup Steps 1–7](../README.md) · [STARTER-KIT-COMMANDS.md](../../STARTER-KIT-COMMANDS.md) · [Glossary](../README.md#glossary)

---

## FAQ

### Is this repo a runnable app?

No. It is a **recipe book** (rules, agents, docs, scaffolds). Your app is created in a folder by `pnpm buildproject` after enough kickoff exists. See [STARTHERE.md](../../STARTHERE.md).

### What do I need before `pnpm buildproject`?

**Scaffold gate only:**

1. `docs/setup/_artifacts/STACK.md`
2. `docs/setup/_artifacts/project-brief/project-brief.md` with `status: draft` **or** `active`

You do **not** need `build_ready` or threat models to create the skeleton. Those are required before **feature BUILD** (protected routes). Details: [../_artifacts/README.md](../_artifacts/README.md#gates-scaffold-vs-build).

### Which stack should I pick on Day 1?

**`sveltekit-neon-kinde-do`** if you want a working baseline after scaffold. Every other catalog profile is lean/stub — framework CLI + security stubs; you still wire auth/DB/routes. See [profiles/README.md](stack/profiles/README.md).

### Where is the agent picker / how do I run kickoff?

1. Open the project folder in **Cursor**.
2. Open **Chat** (Agent mode if available — not plain Ask-only if you want the AI to write files).
3. Type `/` and choose **`/kickoff`**, **or** open the agent picker and select **Project Kickoff**, **or** paste [cursor-kickoff.md](code/cursor/cursor-kickoff.md).

Rules under `.cursor/rules/` apply automatically to Agent chats in this workspace. If the AI ignores security rules, confirm you are in the kit/app folder that contains `.cursor/rules/`, and that you are not in a bare chat outside the project.

### Can I skip the 11-agent feature workflow?

For small UI-only changes inside an already-hardened area, use the [minimum agent path](../../AGENTS.md#minimum-agent-path). For auth, payments, multi-tenant data, or new public endpoints, use the full 0–11 path (or `/new-feature`).

### What is the difference between `buildproject` and `bootstrap`?

`pnpm buildproject` installs the governance kit (when needed) **and** runs bootstrap. `pnpm bootstrap` only materializes the scaffold when the kit is already present. Same scaffold gate. See [STARTER-KIT-COMMANDS.md](../../STARTER-KIT-COMMANDS.md).

### Do I need Step 5b (GitHub security) before `pnpm dev`?

No for **local-only**. Yes before a shared/public remote. Weekend path: [guides/weekend-path.md](guides/weekend-path.md).

---

## Error → fix matrix

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `buildproject` / scaffold gate fails; mentions brief or STACK | Missing artifacts | Create `docs/setup/_artifacts/STACK.md` and a brief with `status: draft` or `active`. Re-run kickoff. |
| Gate message mentions `build_ready` / threat models but you only wanted a skeleton | Stale docs or wrong mode | Scaffold does **not** need MVE. Update kit or ignore advice that demands `build_ready` for skeleton. Confirm script uses `--mode scaffold`. |
| `profile is governance-only` | STACK profile is kit-maintenance only | Set an app profile in `STACK.md` (prefer `sveltekit-neon-kinde-do`). |
| Scaffold succeeded but almost no routes / no auth | Lean/stub profile | Expected. Either switch to `sveltekit-neon-kinde-do` and re-scaffold with care, or wire auth/DB via profile doc + agents. |
| `pnpm dev` / preflight fails on env | Missing or invalid `.env` | Copy `.env.example` → `.env`; fill required vars; never commit `.env`. |
| Kinde login redirect errors | Callback URL / env mismatch | Match Kinde dashboard redirect URIs to local/staging URLs in `.env` (`KINDE_*`, site URL). |
| Neon / DB connection errors | Bad `DATABASE_URL` or network | Check connection string, branch, and that the DB allows your IP; use pooler URL if documented by the scaffold. |
| Rate limit / Redis errors | Upstash (or store) not configured | Set Upstash (or profile rate-limit) env vars, or disable only in documented local-dev paths — never in production. |
| AI “won’t just build” / asks many questions | Confusion Protocol + kickoff rules | Expected for auth/schema ambiguity. Answer one question, or finish brief/`build_ready` for that scope. |
| `/new-feature` refuses to proceed | BUILD gate | Brief `active`, manifest `build_ready`, threat model for the feature. Run `check-kickoff-gate.py --mode build` if unsure. |
| `sfw` / install blocked | Socket Firewall not installed or package not approved | Install `sfw` per [guides/socket-firewall.md](guides/socket-firewall.md); use `sfw pnpm add`; run `pnpm approve-builds` when prompted. |
| CI / Gitleaks failing on push | Secret-like string in history or files | Remove secrets; rotate if real; see `.gitleaksignore` only for historical false positives with review. |

---

## Still stuck?

1. Re-read [setup/README.md](README.md) for your current step’s **Done when**.
2. Check [../_artifacts/README.md](../_artifacts/README.md) gate table.
3. Ask Cursor: *“Read docs/setup/_resources/faq.md and help me fix \<error message\>.”*
4. Full runbook: [guides/project-kickoff.md](guides/project-kickoff.md).
