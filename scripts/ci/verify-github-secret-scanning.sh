#!/usr/bin/env bash
# Verify GitHub repo security settings (wrapper around setup script).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
exec bash "$SCRIPT_DIR/../setup/github-repo-security.sh" --verify "$@"
