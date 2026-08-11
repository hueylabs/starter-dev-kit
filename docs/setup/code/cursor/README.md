# Cursor kickoff

**Who:** Developers already in Cursor.  
**What:** Run kickoff via `/kickoff`, Project Kickoff agent, or paste prompt.  
**When:** Kit cloned or governance already in the workspace.  
**Why:** Same artifacts as other channels; Cursor shines when the kit is on disk.

---

## Prerequisites

1. `git clone https://github.com/hueylabs/starter-dev-kit.git`
2. Open the folder in Cursor
3. Node 20+ and pnpm for scaffold

Full tool steps: [docs/setup/README.md](../../README.md) Steps 1–3.

---

## Run kickoff

Pick **one**:

| Method | How |
|--------|-----|
| **Slash command** | `/kickoff` in Cursor chat |
| **Agent** | Open **Project Kickoff** from the agent panel |
| **Paste prompt** | Copy the block in [cursor-kickoff.md](cursor-kickoff.md) into a new chat |

Outputs: `docs/setup/_artifacts/` in the open workspace.

Prefer Claude Code or chat without cloning first? → [../README.md](../README.md) · [../../README.md](../../README.md)

---

## Scaffold

```bash
pnpm buildproject -- --app /path/to/your-project
```

Then [AGENTS.md](../../../../AGENTS.md) for feature BUILD. Canonical skill logic (maintainers): [`../../source/skills/`](../../_resources/source/skills/).
