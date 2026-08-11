# Claude.ai Project setup

1. In Claude.ai: **Projects** → **New project** (e.g. `Starter Dev Kickoff`).
2. Upload **all files** from [`knowledge/`](knowledge/).
3. Add Project instructions from [`INSTRUCTIONS.md`](INSTRUCTIONS.md) (or paste as the first message).
4. Starter message:

```text
You are running Starter Dev Kit kickoff using the Project knowledge files.

My project root is: <ABSOLUTE_PATH_TO_MY_APP>

Rules: one question at a time; Security Challenge Protocol; emit full files with SAVE TO: paths; do not claim build_ready until MVE passes; after build_ready emit the BUILD plan and tell me to scaffold with Claude Code or Cursor.

Start by confirming the project root, then ask your first question.
```

5. Save each artifact under the project root, then scaffold via [../code/claude-code/](../code/claude-code/) or [../code/cursor/](../code/cursor/).

After kit updates that change knowledge files, re-upload — see [../maintaining-distributions.md](../_resources/maintaining-distributions.md).
