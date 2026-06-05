#!/usr/bin/env bash
# Verify GitHub Secret Scanning and push protection on the remote repo.
# Requires: gh CLI + gh auth login (repo admin or security manager).
# Usage: ./scripts/ci/verify-github-secret-scanning.sh
set -euo pipefail

REPO="${GITHUB_REPOSITORY:-hueylabs/starter-dev-kit}"
DOCS="docs/setup/guides/github-repo-security-setup.md"

failures=0

require_status() {
  local label="$1"
  local status="$2"
  if [ "$status" = "enabled" ]; then
    echo "✅ ${label}: enabled"
  else
    echo "❌ ${label}: ${status:-not reported}"
    failures=$((failures + 1))
  fi
}

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI: brew install gh"
  echo "Then authenticate: gh auth login"
  echo "Manual checklist: ${DOCS}"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Not authenticated with GitHub."
  echo "Run: gh auth login"
  echo ""
  echo "Manual checklist (${DOCS}):"
  echo "  Settings → Code security and analysis"
  echo "  - Secret scanning"
  echo "  - Secret scanning push protection"
  echo "  - Dependabot alerts / security updates"
  exit 1
fi

echo "Checking security settings for ${REPO}..."
echo ""

analysis="$(gh api "repos/${REPO}" --jq '.security_and_analysis // {}')"

if [ "$analysis" = "{}" ] || [ "$analysis" = "null" ]; then
  echo "❌ security_and_analysis not returned — token may lack admin access on ${REPO}"
  exit 1
fi

require_status "Secret scanning" "$(echo "$analysis" | jq -r '.secret_scanning.status // "disabled"')"
require_status "Secret scanning push protection" "$(echo "$analysis" | jq -r '.secret_scanning_push_protection.status // "disabled"')"
require_status "Dependabot security updates" "$(echo "$analysis" | jq -r '.dependabot_security_updates.status // "disabled"')"

echo ""
if [ "$failures" -eq 0 ]; then
  echo "All required GitHub secret-scanning settings are enabled."
  exit 0
fi

echo "${failures} required setting(s) missing. Enable them in Settings → Code security and analysis."
echo "See ${DOCS}"
exit 1
