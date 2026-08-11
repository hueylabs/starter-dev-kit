# ChatGPT Project setup

1. **Projects** → **New project**.
2. Upload all files from [`knowledge/`](knowledge/).
3. Starter message:

```text
You are running Starter Dev Kit kickoff using the Project knowledge files (guardrails, templates, security-challenge, kickoff-output-bundle, agents-build-steps, companions).

My project root is: <ABSOLUTE_PATH_TO_MY_APP>

Rules: one question at a time; Security Challenge Protocol; emit full file bodies with SAVE TO: paths; do not claim build_ready until MVE passes; after build_ready emit the BUILD plan, then scaffold with Claude Code or Cursor.

Start by confirming the project root, then ask your first question.
```

Custom GPT alternative: [`CUSTOM_GPT_INSTRUCTIONS.md`](CUSTOM_GPT_INSTRUCTIONS.md) + same `knowledge/`.
