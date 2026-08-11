#!/usr/bin/env bash
# Shared helpers for bootstrap-app.sh — source only.
set -eu

KIT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

die() {
  echo "bootstrap-app: $*" >&2
  exit 1
}

default_stack_path() {
  echo "${STACK_PATH:-$KIT_ROOT/docs/setup/_artifacts/STACK.md}"
}

resolve_profile_from_stack() {
  local stack_file="$1"
  [[ -f "$stack_file" ]] || die "STACK not found: $stack_file (run kickoff first or pass --profile)"
  local profile
  profile="$(grep -E '^profile:' "$stack_file" | head -1 | sed 's/^profile:[[:space:]]*//' | tr -d '"' | tr -d "'")"
  [[ -n "$profile" ]] || die "No profile: key in $stack_file"
  echo "$profile"
}

manifest_path_for_profile() {
  local profile="$1"
  echo "$KIT_ROOT/docs/setup/_resources/stack/scaffolds/$profile/manifest.yaml"
}

app_root_default() {
  echo "${APP_ROOT:-$KIT_ROOT}"
}
