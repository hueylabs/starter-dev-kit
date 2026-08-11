#!/usr/bin/env bash
# Fail CI when pnpm-lock.yaml changes without package.json or pnpm-workspace.yaml (allowBuilds sync).
set -euo pipefail

BASE="${GITHUB_BASE_REF:-main}"

if ! git rev-parse --verify "origin/${BASE}" >/dev/null 2>&1; then
  echo "Skipping approve-builds sync check: origin/${BASE} not found (shallow clone?)."
  exit 0
fi

CHANGED="$(git diff --name-only "origin/${BASE}...HEAD")"

if echo "$CHANGED" | grep -q '^pnpm-lock\.yaml$'; then
  if echo "$CHANGED" | grep -qE '^(package\.json|pnpm-workspace\.yaml)$'; then
    echo "✅ pnpm-lock.yaml changed with package.json or pnpm-workspace.yaml"
    exit 0
  fi
  echo "::error::pnpm-lock.yaml changed but package.json / pnpm-workspace.yaml did not."
  echo "Run: sfw pnpm install && pnpm approve-builds — then commit lockfile + allowBuilds config."
  echo "Maintainers: add PR label skip-approve-builds-check only for lockfile-only bumps with no new install scripts."
  exit 1
fi

echo "✅ No pnpm-lock.yaml change — approve-builds sync check skipped"
