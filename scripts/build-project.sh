#!/usr/bin/env bash
# Install governance kit (optional), verify kickoff gate, bootstrap app skeleton.
# Usage:
#   From kit repo into a new app folder:
#     pnpm buildproject -- --app /path/to/your-project
#   From an installed project (kickoff complete):
#     pnpm buildproject
set -eu

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
KIT_REPO="$(cd "$SCRIPT_DIR/.." && pwd)"

APP_ROOT=""
SKIP_INSTALL=0
DRY_RUN=0
SKIP_KICKOFF_GATE=0
FORCE=0
SETUP_GITHUB_SECURITY=0
SKIP_GITHUB_SECURITY=0

die() {
  echo "buildproject: $*" >&2
  exit 1
}

print_kickoff_next_steps() {
  echo "" >&2
  echo "Next steps before buildproject can run (scaffold gate):" >&2
  echo "  1. Kickoff — docs/setup/code/cursor/cursor-kickoff.md" >&2
  echo "     (or Project Kickoff agent / kickoff-orchestrator skill)" >&2
  echo "  2. Create docs/setup/_artifacts/STACK.md (stack-definition)" >&2
  echo "  3. Create project-brief.md with status: draft OR active" >&2
  echo "  Full MVE (build_ready + P0 threat models) is for feature BUILD, not scaffold." >&2
  echo "  Checklist: docs/setup/README.md Step 4–5" >&2
}

usage() {
  cat <<'EOF'
Usage: pnpm buildproject [-- options]

Install governance kit, verify scaffold kickoff gate, then bootstrap the app.

Options (pass after --):
  --app PATH            Target project directory (required when installing from kit repo)
  --skip-install        Skip copying kit files (project already has governance kit)
  --dry-run             Preview bootstrap without writing app files
  --force               Allow bootstrap when src/ already exists
  --skip-kickoff-gate   Maintainer testing only — bypass scaffold gate
  --setup-github-security
                        Apply GitHub repo security when gh + remote are ready (Step 5b)
  --skip-github-security
                        Skip GitHub security auto-apply (instructions still print)
  -h, --help            Show this help

Scaffold gate (default): STACK.md present + brief status draft|active.
Full MVE (build_ready, P0 threat models, rate-limits) is required before feature
BUILD — not for skeleton generation. See docs/setup/README.md.

Examples:
  pnpm buildproject -- --app ~/projects/my-app
  pnpm buildproject
  pnpm buildproject -- --dry-run
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --) shift; continue ;;
    --app) APP_ROOT="${2:?}"; shift ;;
    --skip-install) SKIP_INSTALL=1 ;;
    --dry-run) DRY_RUN=1 ;;
    --force) FORCE=1 ;;
    --skip-kickoff-gate) SKIP_KICKOFF_GATE=1 ;;
    --setup-github-security) SETUP_GITHUB_SECURITY=1 ;;
    --skip-github-security) SKIP_GITHUB_SECURITY=1 ;;
    -h | --help) usage; exit 0 ;;
    *) die "unknown option: $1 (use: pnpm buildproject -- --help)" ;;
  esac
  shift
done

if [[ -z "$APP_ROOT" ]]; then
  APP_ROOT="$(pwd)"
fi

APP_ROOT="$(cd "$APP_ROOT" && pwd)"

is_kit_repo() {
  [[ -d "$1/docs/setup/_resources/stack/scaffolds" ]]
}

install_kit() {
  local src="$1"
  local dest="$2"
  echo "Installing governance kit from $src → $dest"

  local paths=(
    .cursor
    .github
    docs
    scripts
    .env.example
    .gitleaks.toml
    SECURITY.md
    AGENTS.md
  )

  mkdir -p "$dest"

  for rel in "${paths[@]}"; do
    if [[ ! -e "$src/$rel" ]]; then
      die "kit source missing $src/$rel"
    fi
    echo "  copy $rel"
    if [[ -d "$src/$rel" ]]; then
      mkdir -p "$dest/$(dirname "$rel")"
      cp -R "$src/$rel" "$dest/$rel"
    else
      cp "$src/$rel" "$dest/$rel"
    fi
  done

  chmod +x "$dest/scripts/"*.sh 2>/dev/null || true
  chmod +x "$dest/scripts/setup/"*.sh 2>/dev/null || true
  chmod +x "$dest/scripts/ci/"*.sh 2>/dev/null || true
  chmod +x "$dest/scripts/scaffold/"*.py 2>/dev/null || true
  chmod +x "$dest/scripts/scaffold/"*.sh 2>/dev/null || true

  if [[ ! -f "$dest/package.json" ]]; then
    echo "  write package.json (minimal consumer scripts)"
    cat >"$dest/package.json" <<'PKG'
{
  "name": "app",
  "private": true,
  "packageManager": "pnpm@10.32.0",
  "scripts": {
    "bootstrap": "bash scripts/bootstrap-app.sh",
    "buildproject": "bash scripts/build-project.sh",
    "setup:github-security": "bash scripts/setup/github-repo-security.sh",
    "verify:github-security": "bash scripts/ci/verify-github-secret-scanning.sh"
  }
}
PKG
  fi
}

# ── Install ───────────────────────────────────────────────────────────────────
if [[ "$SKIP_INSTALL" -eq 0 ]]; then
  if is_kit_repo "$APP_ROOT" && [[ -f "$APP_ROOT/docs/setup/_artifacts/STACK.md" || -f "$APP_ROOT/docs/setup/_artifacts/project-brief/project-brief.md" ]]; then
    echo "Governance kit already present in $APP_ROOT (use --skip-install to silence)"
  elif is_kit_repo "$KIT_REPO" && [[ "$APP_ROOT" != "$KIT_REPO" ]]; then
    install_kit "$KIT_REPO" "$APP_ROOT"
  elif is_kit_repo "$KIT_REPO" && [[ "$APP_ROOT" == "$KIT_REPO" ]]; then
    echo "Using kit repo as project root (skip install)"
  else
    die "cannot install: run from starter-dev-kit with --app /path/to/project, or install kit manually (docs/setup/README.md §1)"
  fi
fi

[[ -d "$APP_ROOT/docs/setup/_resources/stack/scaffolds" ]] || die "missing scaffolds in $APP_ROOT — install governance kit first"

# ── Kickoff gate ──────────────────────────────────────────────────────────────
STACK_FILE="$APP_ROOT/docs/setup/_artifacts/STACK.md"
if [[ ! -f "$STACK_FILE" ]]; then
  echo "buildproject blocked — kickoff not complete:" >&2
  echo "  - missing STACK.md: $STACK_FILE" >&2
  print_kickoff_next_steps
  die "complete kickoff in $APP_ROOT, then re-run pnpm buildproject"
fi

PROFILE="$(grep -E '^profile:' "$STACK_FILE" | head -1 | sed 's/^profile:[[:space:]]*//' | tr -d '"' | tr -d "'")"
[[ -n "$PROFILE" ]] || die "no profile: in $STACK_FILE"

if [[ "$PROFILE" == "governance-only" ]]; then
  die "profile is governance-only — pick an app profile in STACK.md before buildproject"
fi

if [[ "$SKIP_KICKOFF_GATE" -eq 0 ]]; then
  python3 "$APP_ROOT/scripts/scaffold/check-kickoff-gate.py" \
    --kit-root "$APP_ROOT" \
    --profile "$PROFILE" \
    --mode scaffold || {
    print_kickoff_next_steps
    die "kickoff incomplete for scaffold — need STACK.md + brief (draft|active), then re-run pnpm buildproject"
  }
fi

# ── Bootstrap ─────────────────────────────────────────────────────────────────
BOOTSTRAP_ARGS=(--app-root "$APP_ROOT" --skip-kickoff-gate)
[[ "$DRY_RUN" -eq 1 ]] && BOOTSTRAP_ARGS+=(--dry-run)
[[ "$FORCE" -eq 1 ]] && BOOTSTRAP_ARGS+=(--force)
[[ "$SETUP_GITHUB_SECURITY" -eq 1 ]] && BOOTSTRAP_ARGS+=(--setup-github-security)
[[ "$SKIP_GITHUB_SECURITY" -eq 1 ]] && BOOTSTRAP_ARGS+=(--skip-github-security)
# Gate enforced above; bootstrap skips duplicate check unless maintainer used --skip-kickoff-gate here too

echo ""
echo "Kickoff gate passed — bootstrapping profile: $PROFILE"
bash "$APP_ROOT/scripts/bootstrap-app.sh" "${BOOTSTRAP_ARGS[@]}"
