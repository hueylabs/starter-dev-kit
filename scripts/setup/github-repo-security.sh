#!/usr/bin/env bash
# Apply or verify GitHub repo security + branch protection for this kit or a bootstrapped app.
#
# Usage:
#   scripts/setup/github-repo-security.sh              # apply (default)
#   scripts/setup/github-repo-security.sh --verify     # verify only
#   scripts/setup/github-repo-security.sh --dry-run    # print planned changes
#
# Requires: gh CLI (brew install gh), gh auth login, repo admin on the target repo.
# Docs: docs/setup/_resources/guides/github-repo-security-setup.md
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
DOCS="docs/setup/_resources/guides/github-repo-security-setup.md"

MODE="apply"
DRY_RUN=0
PROFILE="auto"
BRANCH="main"
REQUIRE_CODE_OWNERS=0

KIT_CHECKS=('Secret Scan (Gitleaks)' 'Analyze')
# 'Build' only runs in CI when detect-scaffold reports full_app=true (svelte.config.js present —
# see .github/workflows/ci.yml). Lean/stub app profiles (no svelte.config.js) never emit that
# check, so requiring it would make branch protection permanently red. Resolved at runtime below.
APP_CHECKS_FULL=('Secret Scan (Gitleaks)' 'Analyze' 'Quality Gates' 'Supply Chain' 'Build')
APP_CHECKS_LEAN=('Secret Scan (Gitleaks)' 'Analyze' 'Quality Gates' 'Supply Chain')

usage() {
  cat <<EOF
Usage: scripts/setup/github-repo-security.sh [options]

  --apply              Enable repo security + branch protection (default)
  --verify             Verify settings only (no changes)
  --dry-run            Show what would be applied
  --profile auto|kit|app
                       auto: app when src/ + package.json exist, else kit (default)
  --branch NAME        Protected branch (default: main)
  --require-code-owners
                       Require CODEOWNERS review on PRs (off by default)
  -h, --help           Show this help

Environment:
  GITHUB_REPOSITORY    owner/repo (optional; inferred from git remote when unset)

pnpm:
  pnpm setup:github-security
  pnpm verify:github-security
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --apply) MODE="apply" ;;
    --verify) MODE="verify" ;;
    --dry-run) DRY_RUN=1 ;;
    --profile)
      PROFILE="${2:?--profile requires auto, kit, or app}"
      shift
      ;;
    --branch)
      BRANCH="${2:?--branch requires a branch name}"
      shift
      ;;
    --require-code-owners) REQUIRE_CODE_OWNERS=1 ;;
    -h | --help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
  shift
done

require_gh() {
  if ! command -v gh >/dev/null 2>&1; then
    echo "Install GitHub CLI: brew install gh" >&2
    echo "Manual checklist: ${DOCS}" >&2
    exit 1
  fi
  if ! gh auth status >/dev/null 2>&1; then
    echo "Not authenticated with GitHub. Run: gh auth login" >&2
    echo "Manual checklist: ${DOCS}" >&2
    exit 1
  fi
}

resolve_repo() {
  if [[ -n "${GITHUB_REPOSITORY:-}" ]]; then
    echo "$GITHUB_REPOSITORY"
    return
  fi
  if gh repo view --json nameWithOwner -q .nameWithOwner 2>/dev/null; then
    return
  fi
  echo "Could not resolve GitHub repo. Set GITHUB_REPOSITORY=owner/repo or run inside a linked git repo." >&2
  exit 1
}

resolve_profile() {
  case "$PROFILE" in
    kit | app) echo "$PROFILE" ;;
    auto)
      if [[ -d "${REPO_ROOT}/src" && -f "${REPO_ROOT}/package.json" ]]; then
        echo "app"
      else
        echo "kit"
      fi
      ;;
    *)
      echo "Invalid --profile: ${PROFILE} (use auto, kit, or app)" >&2
      exit 1
      ;;
  esac
}

# Mirrors detect-scaffold's full_app detection in .github/workflows/ci.yml — CI only emits a
# 'Build' check when a svelte.config.js/ts is present. Lean/stub app profiles never emit it.
is_full_app() {
  [[ -f "${REPO_ROOT}/svelte.config.js" || -f "${REPO_ROOT}/svelte.config.ts" ]]
}

resolve_app_checks() {
  if is_full_app; then
    printf '%s\n' "${APP_CHECKS_FULL[@]}"
  else
    printf '%s\n' "${APP_CHECKS_LEAN[@]}"
  fi
}

status_label() {
  local label="$1"
  local status="$2"
  if [[ "$status" == "enabled" ]]; then
    echo "✅ ${label}: enabled"
  else
    echo "❌ ${label}: ${status:-not reported}"
  fi
}

verify_repo_security() {
  local repo="$1"
  local failures=0
  local analysis

  echo "Checking security settings for ${repo}..."
  echo ""

  analysis="$(gh api "repos/${repo}" --jq '.security_and_analysis // {}')"
  if [[ "$analysis" == "{}" || "$analysis" == "null" ]]; then
    echo "❌ security_and_analysis not returned — token may lack admin access on ${repo}" >&2
    return 1
  fi

  if ! command -v jq >/dev/null 2>&1; then
    echo "Install jq: brew install jq" >&2
    return 1
  fi

  local -a security_checks=(
    "Secret scanning|secret_scanning"
    "Secret scanning push protection|secret_scanning_push_protection"
    "Dependabot security updates|dependabot_security_updates"
  )
  local pair label key status
  for pair in "${security_checks[@]}"; do
    label="${pair%%|*}"
    key="${pair##*|}"
    status="$(echo "$analysis" | jq -r --arg k "$key" '.[$k].status // "disabled"')"
    status_label "$label" "$status"
    if [[ "$status" != "enabled" ]]; then
      failures=$((failures + 1))
    fi
  done

  echo ""
  if [[ "$failures" -eq 0 ]]; then
    echo "All required GitHub code-security settings are enabled."
    return 0
  fi

  echo "${failures} required setting(s) missing. Run: pnpm setup:github-security" >&2
  echo "See ${DOCS}" >&2
  return 1
}

verify_branch_protection() {
  local repo="$1"
  local branch="$2"
  local profile="$3"
  local protection
  local -a expected=()
  local missing=0 check

  if ! protection="$(gh api "repos/${repo}/branches/${branch}/protection" 2>/dev/null)"; then
    echo "❌ Branch protection not configured for ${branch}" >&2
    return 1
  fi

  if ! command -v jq >/dev/null 2>&1; then
    echo "Install jq: brew install jq" >&2
    return 1
  fi

  if [[ "$profile" == "app" ]]; then
    mapfile -t expected < <(resolve_app_checks)
  else
    expected=("${KIT_CHECKS[@]}")
  fi

  echo "Branch protection (${branch}, profile: ${profile}):"
  for check in "${expected[@]}"; do
    if echo "$protection" | jq -e --arg c "$check" '.required_status_checks.contexts | index($c) != null' >/dev/null; then
      echo "  ✅ required check: ${check}"
    else
      echo "  ❌ missing required check: ${check}"
      missing=$((missing + 1))
    fi
  done

  if [[ "$(echo "$protection" | jq -r '.enforce_admins.enabled // false')" != "true" ]]; then
    echo "  ❌ enforce_admins is not enabled"
    missing=$((missing + 1))
  else
    echo "  ✅ enforce_admins: enabled"
  fi

  if [[ "$missing" -gt 0 ]]; then
    echo ""
    echo "Branch protection incomplete. Run: pnpm setup:github-security" >&2
    return 1
  fi

  echo ""
  echo "Branch protection looks correct for profile '${profile}'."
  return 0
}

apply_repo_security() {
  local repo="$1"

  echo "→ Enabling Dependabot alerts"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "  [dry-run] PUT repos/${repo}/vulnerability-alerts"
  else
    gh api --method PUT "repos/${repo}/vulnerability-alerts" >/dev/null
  fi

  echo "→ Enabling Dependabot security updates + repo hygiene"
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "  [dry-run] PATCH repos/${repo} (dependabot_security_updates, delete_branch_on_merge, allow_update_branch)"
  else
    gh api --method PATCH "repos/${repo}" --input - <<'EOF' >/dev/null
{
  "security_and_analysis": {
    "dependabot_security_updates": { "status": "enabled" },
    "secret_scanning": { "status": "enabled" },
    "secret_scanning_push_protection": { "status": "enabled" }
  },
  "delete_branch_on_merge": true,
  "allow_update_branch": true
}
EOF
  fi
}

apply_branch_protection() {
  local repo="$1"
  local branch="$2"
  local profile="$3"
  local -a checks=()
  local checks_json="["

  if [[ "$profile" == "app" ]]; then
    mapfile -t checks < <(resolve_app_checks)
  else
    checks=("${KIT_CHECKS[@]}")
  fi

  for check in "${checks[@]}"; do
    checks_json+='{"context":"'"${check//\"/\\\"}"'"},'
  done
  checks_json="${checks_json%,}]"

  echo "→ Configuring branch protection on ${branch} (profile: ${profile})"
  echo "  Required checks: ${checks[*]}"

  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "  [dry-run] PUT repos/${repo}/branches/${branch}/protection"
    return
  fi

  local code_owner_reviews="false"
  if [[ "$REQUIRE_CODE_OWNERS" -eq 1 ]]; then
    code_owner_reviews="true"
  fi

  gh api --method PUT "repos/${repo}/branches/${branch}/protection" --input - <<EOF >/dev/null
{
  "required_status_checks": {
    "strict": true,
    "checks": ${checks_json}
  },
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": ${code_owner_reviews},
    "require_last_push_approval": true,
    "required_approving_review_count": 1
  },
  "restrictions": null,
  "required_conversation_resolution": true,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
}

main() {
  local repo profile failures=0

  require_gh
  repo="$(resolve_repo)"
  profile="$(resolve_profile)"

  cd "$REPO_ROOT"

  echo "GitHub repo: ${repo}"
  echo "Profile: ${profile} (--profile ${PROFILE})"
  echo "Branch: ${BRANCH}"
  echo ""

  if [[ "$MODE" == "verify" ]]; then
    verify_repo_security "$repo" || failures=$((failures + 1))
    verify_branch_protection "$repo" "$BRANCH" "$profile" || failures=$((failures + 1))
    exit "$failures"
  fi

  if [[ "$profile" == "app" ]]; then
    if is_full_app; then
      echo "App profile (full app — svelte.config.js found): requiring Quality Gates, Supply Chain, and Build."
    else
      echo "App profile (lean/stub scaffold — no svelte.config.js): requiring Quality Gates and Supply Chain only."
      echo "CI never emits a 'Build' check for lean profiles — see .github/workflows/ci.yml detect-scaffold.full_app."
    fi
    echo "Ensure CI has run at least once on ${BRANCH} or a PR so GitHub recognizes check names."
    echo ""
  else
    echo "Kit profile: orchestrator-only (no src/). Skipping app-only CI checks."
    echo ""
  fi

  apply_repo_security "$repo"
  apply_branch_protection "$repo" "$BRANCH" "$profile"

  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo ""
    echo "Dry run complete. Re-run without --dry-run to apply."
    exit 0
  fi

  echo ""
  echo "Verifying applied settings..."
  echo ""
  verify_repo_security "$repo" || failures=$((failures + 1))
  verify_branch_protection "$repo" "$BRANCH" "$profile" || failures=$((failures + 1))

  if [[ "$failures" -gt 0 ]]; then
    exit 1
  fi

  echo ""
  echo "GitHub security setup complete for ${repo}."
  if [[ "$profile" == "app" ]]; then
    echo "Optional: add SOCKET_SECURITY_API_KEY — see ${DOCS}"
  fi
}

main "$@"
