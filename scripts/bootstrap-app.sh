#!/usr/bin/env bash
# Bootstrap app structure from docs/setup/_artifacts/STACK.md profile manifest.
# Usage:
#   bash scripts/bootstrap-app.sh [--dry-run] [--force] [--profile SLUG] [--app-root PATH]
set -eu

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# shellcheck source=scaffold/lib.sh
source "$SCRIPT_DIR/scaffold/lib.sh"

DRY_RUN=0
FORCE=0
PROFILE=""
APP_ROOT=""
SKIP_CLI=0
SKIP_INSTALL=0
SKIP_KICKOFF_GATE=0
SETUP_GITHUB_SECURITY=0
SKIP_GITHUB_SECURITY=0

usage() {
  cat <<'EOF'
Usage: scripts/bootstrap-app.sh [options]

  --dry-run              Print actions without executing
  --force                Allow bootstrap when src/ already exists
  --profile SLUG         Override profile (default: read from STACK.md)
  --app-root DIR         Target app directory (default: repo root)
  --skip-cli             Skip framework_cli from manifest
  --skip-install         Skip pnpm add steps
  --skip-kickoff-gate    Maintainer testing only — bypass MVE gate
  --setup-github-security
                         Apply GitHub repo security when gh + remote are ready
  --skip-github-security Skip GitHub security auto-apply (Step 5b instructions still print)
  -h, --help             Show this help

Requires docs/setup/_artifacts/STACK.md unless --profile is set.

Kickoff gate (scaffold mode): STACK.md + project brief with status draft or active.
Full MVE (build_ready, threat models, rate-limits) is required before feature BUILD — not for skeleton generation.
Same gate script: scripts/scaffold/check-kickoff-gate.py --mode build
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --force) FORCE=1 ;;
    --profile) PROFILE="${2:?}"; shift ;;
    --app-root) APP_ROOT="${2:?}"; shift ;;
    --skip-cli) SKIP_CLI=1 ;;
    --skip-install) SKIP_INSTALL=1 ;;
    --skip-kickoff-gate) SKIP_KICKOFF_GATE=1 ;;
    --setup-github-security) SETUP_GITHUB_SECURITY=1 ;;
    --skip-github-security) SKIP_GITHUB_SECURITY=1 ;;
    -h | --help) usage; exit 0 ;;
    *) die "unknown option: $1" ;;
  esac
  shift
done

[[ -z "$APP_ROOT" ]] && APP_ROOT="$(app_root_default)"

if [[ -z "$PROFILE" ]]; then
  PROFILE="$(resolve_profile_from_stack "$(default_stack_path)")"
fi

MANIFEST="$(manifest_path_for_profile "$PROFILE")"
[[ -f "$MANIFEST" ]] || die "no scaffold manifest for profile '$PROFILE' at $MANIFEST"

if [[ "$SKIP_KICKOFF_GATE" -eq 0 && "$PROFILE" != "governance-only" ]]; then
  python3 "$SCRIPT_DIR/scaffold/check-kickoff-gate.py" \
    --kit-root "$KIT_ROOT" \
    --profile "$PROFILE" \
    --mode scaffold || die "scaffold kickoff gate failed (see above)"
fi

ARGS=(--kit-root "$KIT_ROOT" --app-root "$APP_ROOT" --profile "$PROFILE")
[[ "$DRY_RUN" -eq 1 ]] && ARGS+=(--dry-run)
[[ "$FORCE" -eq 1 ]] && ARGS+=(--force)
[[ "$SKIP_CLI" -eq 1 ]] && ARGS+=(--skip-cli)
[[ "$SKIP_INSTALL" -eq 1 ]] && ARGS+=(--skip-install)

python3 "$SCRIPT_DIR/scaffold/apply-manifest.py" "${ARGS[@]}"

if [[ "$DRY_RUN" -eq 0 ]]; then
  POST_ARGS=(--app-root "$APP_ROOT")
  [[ "$SETUP_GITHUB_SECURITY" -eq 1 ]] && POST_ARGS+=(--setup-github-security)
  [[ "$SKIP_GITHUB_SECURITY" -eq 1 ]] && POST_ARGS+=(--skip-github-security)
  bash "$SCRIPT_DIR/setup/post-scaffold.sh" "${POST_ARGS[@]}"
fi
