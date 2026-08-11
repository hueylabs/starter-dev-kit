# Claude.ai kickoff

**Who:** People who prefer Claude.ai (chat or Projects) for the interview.  
**What:** Instructions + knowledge pack; you save artifacts into a project folder.  
**When:** Greenfield planning without an IDE for the interview.  
**Why:** Same MVE and file contract as ChatGPT / Claude Code — Claude.ai cannot write your disk.

> The Claude Code **plugin** only runs in Claude Code. This folder is for normal Claude (web / desktop chat / Projects).

---

## Option A — Claude Project

1. Create a Project in Claude.ai.
2. Upload every file under [`knowledge/`](knowledge/).
3. Paste [`INSTRUCTIONS.md`](INSTRUCTIONS.md) into the Project custom instructions (or pin it as the first message).
4. Start: “Start kickoff. My project root is `/absolute/path/to/my-app`.”

Details: [PROJECT_SETUP.md](PROJECT_SETUP.md).

---

## Option B — Paste instructions in a chat

Paste [`INSTRUCTIONS.md`](INSTRUCTIONS.md), attach knowledge files if the UI allows, and state your project root.

---

## Save artifacts

Create each `SAVE TO:` path under your project root. When Claude reports `build_ready`, save the BUILD plan too.

## Scaffold (after interview)

1. **Claude Code:** [../code/claude-code/](../code/claude-code/) → `/starter-dev-kickoff:start-project`
2. **Cursor:** [../code/cursor/](../code/cursor/) → `pnpm buildproject -- --app …`

Setup hub: [../README.md](../README.md)
