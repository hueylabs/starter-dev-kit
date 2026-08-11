# ChatGPT kickoff

**Who:** People who prefer ChatGPT for the interview.  
**What:** Custom GPT or ChatGPT Project; you save artifacts into a project folder.  
**When:** Greenfield without an IDE for the interview.  
**Why:** Same MVE contract — ChatGPT cannot write your disk.

---

## Option A — Custom GPT

1. ChatGPT → **Create a GPT**.
2. Paste [`CUSTOM_GPT_INSTRUCTIONS.md`](CUSTOM_GPT_INSTRUCTIONS.md) into **Instructions**.
3. Upload every file in [`knowledge/`](knowledge/).
4. Start: “Start kickoff. My project root is `/absolute/path/to/my-app`.”

---

## Option B — ChatGPT Project

Follow [`PROJECT_SETUP.md`](PROJECT_SETUP.md).

---

## Save artifacts

Create each `SAVE TO:` path under your project root. Confirm the BUILD plan when `build_ready`.

## Scaffold

- [Claude Code](../code/claude-code/) → `/starter-dev-kickoff:start-project`
- [Cursor](../code/cursor/) → `pnpm buildproject -- --app …`

Setup hub: [../README.md](../README.md) · Sync: [../_resources/maintaining-distributions.md](../_resources/maintaining-distributions.md)
