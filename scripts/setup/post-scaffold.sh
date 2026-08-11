#!/usr/bin/env bash
# Post-bootstrap next steps — GitHub repo security (Step 5b).
# Called from bootstrap-app.sh / build-project.sh after a successful scaffold.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
APP_ROOT=""
APPLY=0
SKIP=0

usage() {
  cat <<'EOF'
Usage: scripts/setup/post-scaffold.sh [options]

  --app-root PATH       App directory (default: cwd)
  --setup-github-security
                        Apply GitHub settings when gh + remote are ready
  --skip-github-security
                        Skip auto-apply (instructions still print)
  -h, --help            Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --app-root) APP_ROOT="${2:?}"; shift ;;
    --setup-github-security) APPLY=1 ;;
    --skip-github-security) SKIP=1 ;;
    -h | --help) usage; exit 0 ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
  shift
done

[[ -n "$APP_ROOT" ]] || APP_ROOT="$(pwd)"
APP_ROOT="$(cd "$APP_ROOT" && pwd)"

DOCS="docs/setup/_resources/guides/github-repo-security-setup.md"
SETUP_SCRIPT="$APP_ROOT/scripts/setup/github-repo-security.sh"

echo ""
echo "══════════════════════════════════════════════════════════════"
echo " Step 5b — Secure your GitHub repo"
echo "══════════════════════════════════════════════════════════════"
echo ""
echo "Before Step 6 (BUILD), connect a remote and protect main:"
echo ""
echo "  1. Create a GitHub repo (empty — no README if you already have commits)"
echo "  2. git remote add origin https://github.com/<you>/<repo>.git"
echo "  3. git push -u origin main"
echo "  4. gh auth login"
echo "  5. pnpm setup:github-security    # app profile after src/ exists"
echo "  6. pnpm verify:github-security"
echo ""
echo "Re-run step 5 after the first green CI run on main or a PR if branch"
echo "protection reports missing checks (Quality Gates, Supply Chain, Build)."
echo ""
echo "Guide: ${DOCS}"
echo ""
echo "Local-only experiment? You may defer Step 5b until you have a public/shared remote."
echo "  Weekend path: docs/setup/_resources/guides/weekend-path.md · FAQ: docs/setup/_resources/faq.md"
echo ""

if [[ "$SKIP" -eq 1 ]]; then
  exit 0
fi

if [[ "${SETUP_GITHUB_SECURITY:-}" == "1" ]]; then
  APPLY=1
fi

if [[ "$APPLY" -eq 0 ]]; then
  echo "Tip: pass --setup-github-security to buildproject/bootstrap to apply"
  echo "     automatically when gh is authenticated and a remote exists."
  exit 0
fi

if [[ ! -f "$SETUP_SCRIPT" ]]; then
  echo "Skip auto-apply: missing $SETUP_SCRIPT"
  exit 0
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "Skip auto-apply: install GitHub CLI (brew install gh), then re-run:"
  echo "  pnpm setup:github-security"
  exit 0
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Skip auto-apply: run gh auth login, push to GitHub, then:"
  echo "  pnpm setup:github-security"
  exit 0
fi

if ! gh repo view --json nameWithOwner -q .nameWithOwner 2>/dev/null; then
  echo "Skip auto-apply: no GitHub remote linked yet. After git push:"
  echo "  pnpm setup:github-security"
  exit 0
fi

if [[ ! -d "$APP_ROOT/src" ]]; then
  echo "Skip auto-apply: no src/ — use kit profile manually if this is governance-only."
  exit 0
fi

echo "Applying GitHub security (app profile)..."
if bash "$SETUP_SCRIPT" --profile app; then
  echo ""
  echo "GitHub security applied. Continue with Step 6 (BUILD)."
else
  echo ""
  echo "Auto-apply incomplete — fix the errors above, then run:"
  echo "  pnpm setup:github-security"
  exit 1
fi
