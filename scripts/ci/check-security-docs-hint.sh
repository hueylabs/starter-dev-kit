#!/usr/bin/env bash
# Optional PR check: warn (or fail with STRICT_SECURITY_DOCS=1) when security-sensitive
# code changes without docs/setup/_artifacts/threat-models/ updates or an explicit N/A in the PR body.
set -euo pipefail

BASE="${GITHUB_BASE_REF:-main}"
STRICT="${STRICT_SECURITY_DOCS:-0}"

if ! git rev-parse --verify "origin/${BASE}" >/dev/null 2>&1; then
  echo "Skipping security-docs hint: origin/${BASE} not found."
  exit 0
fi

CHANGED="$(git diff --name-only "origin/${BASE}...HEAD")"

SENSITIVE_PATTERN='^src/(routes/|lib/server/|hooks\.server\.ts)|^src/lib/schemas/'
if ! echo "$CHANGED" | grep -qE "${SENSITIVE_PATTERN}"; then
  echo "✅ No security-sensitive path changes — security-docs hint skipped"
  exit 0
fi

if echo "$CHANGED" | grep -qE '^docs/setup/_artifacts/threat-models/'; then
  echo "✅ Threat-model docs updated in this PR"
  exit 0
fi

PR_BODY="${PR_BODY:-}"
if echo "$PR_BODY" | grep -qiE 'threat model:\s*n/a|threat-models/.*n/a|no threat model'; then
  echo "✅ PR documents threat model N/A"
  exit 0
fi

MSG="Security-sensitive paths changed (routes, server lib, hooks, schemas) but no docs/setup/_artifacts/threat-models/ update and no 'Threat model: N/A' in PR body. File or justify in the PR template."

if [ "$STRICT" = "1" ]; then
  echo "::error::${MSG}"
  exit 1
fi

echo "::warning::${MSG}"
echo "Enable strict mode: STRICT_SECURITY_DOCS=1 (see docs/operations/pr-security-gates.md)"
exit 0
