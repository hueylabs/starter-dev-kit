#!/usr/bin/env bash
# Run Gitleaks against this repo (.gitleaks.toml at root).
# Usage:
#   ./scripts/run-gitleaks.sh          # full history (CI parity)
#   ./scripts/run-gitleaks.sh protect  # staged changes only (pre-commit)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
CONFIG="${ROOT}/.gitleaks.toml"
MODE="${1:-detect}"

if ! command -v gitleaks >/dev/null 2>&1; then
  echo "gitleaks is not installed."
  echo "Install: brew install gitleaks"
  echo "CI runs the same scan on every PR — see .github/workflows/ci.yml secret-scan job."
  exit 1
fi

case "$MODE" in
  detect)
    gitleaks detect --source . --config "$CONFIG" --no-banner
    ;;
  protect)
    gitleaks protect --source . --config "$CONFIG" --staged --no-banner
    ;;
  *)
    echo "Usage: $0 [detect|protect]" >&2
    exit 1
    ;;
esac
