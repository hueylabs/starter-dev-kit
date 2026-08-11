#!/usr/bin/env bash
# Secret-leak guard — runs Gitleaks on staged files before git commit/push shell commands.
# Fail closed: blocks the shell command if secrets are detected.
set -uo pipefail

input=$(cat)
command=""

if command -v jq >/dev/null 2>&1; then
  command=$(echo "$input" | jq -r '.command // empty' 2>/dev/null || true)
else
  command=$(echo "$input" | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
fi

# Only inspect git commit/push/add commands that might commit secrets
if ! echo "$command" | grep -qE 'git (commit|push|add)'; then
  printf '%s\n' '{ "permission": "allow" }'
  exit 0
fi

repo_root="${CURSOR_PROJECT_DIR:-.}"
gitleaks_script="${repo_root}/scripts/run-gitleaks.sh"

if [[ ! -f "$gitleaks_script" ]]; then
  printf '%s\n' '{ "permission": "allow" }'
  exit 0
fi

if ! command -v gitleaks >/dev/null 2>&1; then
  printf '%s\n' '{"permission":"ask","user_message":"Gitleaks is not installed. Secret scan skipped. Install with: brew install gitleaks","agent_message":"Gitleaks not on PATH — hook could not scan staged files. Recommend: brew install gitleaks"}'
  exit 0
fi

cd "$repo_root" || exit 0
if bash "$gitleaks_script" protect >/dev/null 2>&1; then
  printf '%s\n' '{ "permission": "allow" }'
  exit 0
fi

printf '%s\n' '{"permission":"deny","user_message":"Gitleaks detected a possible secret in staged files. Remove the secret before committing. Run: pnpm audit:secrets","agent_message":"Commit blocked — Gitleaks protect failed on staged files. Do not commit secrets. Run bash scripts/run-gitleaks.sh protect locally to see findings."}'
exit 0
