#!/usr/bin/env bash
# Sync selected governance/CI/docs paths from hueylabs/starter-dev-kit (starterkit remote).
# Preview:  bash scripts/sync-starterkit.sh
# Apply:    bash scripts/sync-starterkit.sh --apply
# Docs:     docs/setup/_resources/guides/starterkit-sync.md
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

REMOTE="${STARTERKIT_REMOTE:-starterkit}"
VERSION_FILE=".starterkit-version"
DOC="docs/setup/_resources/guides/starterkit-sync.md"

# upstream_path|local_path (kit CI scripts: scripts/ci/)
SYNC_PAIRS="
.cursor/rules/|.cursor/rules/
.cursor/agents/|.cursor/agents/
.github/workflows/|.github/workflows/
docs/operations/|docs/operations/
docs/audits/|docs/audits/
docs/setup/_artifacts/threat-models/_template.md|docs/setup/_artifacts/threat-models/_template.md
docs/operations/runbooks/|docs/operations/runbooks/
.gitleaks.toml|.gitleaks.toml
scripts/ci/|scripts/ci/
scripts/setup/|scripts/setup/
scripts/sync-starterkit.sh|scripts/sync-starterkit.sh
docs/setup/_resources/guides/starterkit-sync.md|docs/setup/_resources/guides/starterkit-sync.md
"

APPLY=0
SHOW_HELP=0

for arg in "$@"; do
  case "$arg" in
    --apply) APPLY=1 ;;
    --help|-h) SHOW_HELP=1 ;;
    *)
      echo "Unknown option: $arg" >&2
      echo "Usage: $0 [--apply] [--help]" >&2
      exit 1
      ;;
  esac
done

usage() {
  cat <<EOF
Usage: $0 [--apply] [--help]

Sync selected paths from the starterkit git remote (hueylabs/starter-dev-kit).
Does not use submodules or npm — path-scoped git archive only.

Environment:
  STARTERKIT_REMOTE   Remote name (default: starterkit)
  STARTERKIT_REF      Ref to sync from (default: starterkit/main, else starterkit/HEAD)
  GIT_ALLOW_DIRTY=1   Allow --apply with uncommitted changes

One-time setup (consumer / consultancy repo):
  git remote add starterkit https://github.com/hueylabs/starter-dev-kit.git
  git fetch starterkit

Synced paths (upstream -> local):
$(printf '%s' "$SYNC_PAIRS" | while IFS='|' read -r up loc; do
  [ -z "$up" ] && continue
  printf '  %s -> %s\n' "$up" "$loc"
done)

Never synced: docs/setup/_artifacts/project-brief/project-brief.md docs/decisions/ src/ .env .env.example package.json pnpm-lock.yaml CHANGELOG.md README.md

Documentation: $DOC
EOF
}

if [ "$SHOW_HELP" -eq 1 ]; then
  usage
  exit 0
fi

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "error: not a git repository" >&2
  exit 1
fi

if ! git remote get-url "$REMOTE" >/dev/null 2>&1; then
  echo "error: missing git remote '$REMOTE'" >&2
  echo "" >&2
  echo "Add the upstream standards kit:" >&2
  echo "  git remote add starterkit https://github.com/hueylabs/starter-dev-kit.git" >&2
  echo "  git fetch starterkit" >&2
  echo "" >&2
  echo "See $DOC" >&2
  exit 1
fi

echo "Fetching $REMOTE..."
git fetch "$REMOTE" --quiet

REF=""
if [ -n "${STARTERKIT_REF:-}" ]; then
  if git rev-parse --verify "${STARTERKIT_REF}" >/dev/null 2>&1; then
    REF="${STARTERKIT_REF}"
  else
    echo "error: STARTERKIT_REF '${STARTERKIT_REF}' is not a valid ref" >&2
    exit 1
  fi
elif git rev-parse --verify "${REMOTE}/main" >/dev/null 2>&1; then
  REF="${REMOTE}/main"
elif git rev-parse --verify "${REMOTE}/HEAD" >/dev/null 2>&1; then
  REF="${REMOTE}/HEAD"
else
  echo "error: could not resolve ${REMOTE}/main or ${REMOTE}/HEAD" >&2
  exit 1
fi

NEW_SHA="$(git rev-parse "$REF")"
BASE_SHA=""
if [ -f "$VERSION_FILE" ]; then
  BASE_SHA="$(tr -d '[:space:]' < "$VERSION_FILE")"
  if [ -n "$BASE_SHA" ] && ! git rev-parse --verify "$BASE_SHA" >/dev/null 2>&1; then
    echo "warning: $VERSION_FILE contains unknown SHA '$BASE_SHA' — treating as never synced" >&2
    BASE_SHA=""
  fi
fi

# Build upstream path list for git log (bash 3 — no readarray)
UPSTREAM_PATHS=""
IFS='
'
for pair in $SYNC_PAIRS; do
  [ -z "$pair" ] && continue
  up="${pair%%|*}"
  UPSTREAM_PATHS="$UPSTREAM_PATHS $up"
done
IFS=' '

echo ""
echo "=== Starterkit sync ==="
echo "Remote:  $REMOTE"
echo "Ref:     $REF ($NEW_SHA)"
if [ -n "$BASE_SHA" ]; then
  echo "Last sync: $BASE_SHA"
else
  echo "Last sync: (none — first sync or missing $VERSION_FILE)"
fi
echo ""

echo "=== Commits touching synced paths ==="
if [ -n "$BASE_SHA" ]; then
  if git log --oneline "${BASE_SHA}..${REF}" -- $UPSTREAM_PATHS 2>/dev/null | grep -q .; then
    git log --oneline "${BASE_SHA}..${REF}" -- $UPSTREAM_PATHS
  else
    echo "(no new commits in synced paths)"
  fi
else
  echo "(skipped — no base SHA; see per-path diffs below)"
fi
echo ""

# Extract upstream path to WORK/up for diff --no-index against local (bash 3 safe)
preview_mapped_local() {
  up="$1"
  loc="$2"
  work="$3"

  rm -rf "$work/up"
  mkdir -p "$work"
  if ! git archive "$REF" "$up" 2>/dev/null | tar -x -C "$work" 2>/dev/null; then
    echo "(could not extract $up from $REF)"
    return 0
  fi

  src="$work/$up"
  if [ ! -e "$src" ]; then
    src="$work/${up%/}"
  fi
  if [ ! -e "$src" ]; then
    echo "(extracted path missing for $up)"
    return 0
  fi

  if [ ! -e "$loc" ]; then
    echo "(local $loc does not exist yet — apply will create from upstream $up)"
    return 0
  fi

  if [ -f "$src" ] && [ -f "$loc" ]; then
    diff -u "$loc" "$src" 2>/dev/null || diff -u "$loc" "$src" | head -200 || true
  elif [ -d "$src" ] && [ -d "$loc" ]; then
    diff -ruN "$loc" "$src" 2>/dev/null | head -400 || true
  else
    echo "(type mismatch between local $loc and upstream $up)"
  fi
}

path_has_upstream_delta() {
  up="$1"
  if [ -n "$BASE_SHA" ]; then
    git diff --quiet "${BASE_SHA}..${REF}" -- "$up" 2>/dev/null && return 1
    return 0
  fi
  return 0
}

echo "=== Diff (review before --apply) ==="
PREVIEW_WORK=""
if [ "$APPLY" -eq 0 ]; then
  PREVIEW_WORK="$(mktemp -d "${TMPDIR:-/tmp}/starterkit-preview.XXXXXX")"
  trap 'rm -rf "$PREVIEW_WORK"' EXIT
fi

IFS='
'
for pair in $SYNC_PAIRS; do
  [ -z "$pair" ] && continue
  up="${pair%%|*}"
  loc="${pair#*|}"
  echo "--- $up -> $loc ---"

  if [ -n "$BASE_SHA" ]; then
    if path_has_upstream_delta "$up"; then
      git diff --stat "${BASE_SHA}..${REF}" -- "$up" || true
      git diff "${BASE_SHA}..${REF}" -- "$up" || true
    else
      echo "(no upstream changes since last sync)"
    fi
  fi

  if [ "$up" = "$loc" ]; then
    if [ -z "$BASE_SHA" ]; then
      if git diff --quiet "$REF" -- "$loc" 2>/dev/null; then
        echo "(working tree matches $REF for $loc)"
      else
        git diff --stat "$REF" -- "$loc" || true
        git diff "$REF" -- "$loc" || true
      fi
    elif [ -e "$loc" ]; then
      if ! git diff --quiet "$REF" -- "$loc" 2>/dev/null; then
        echo ""
        echo "Local customisations vs $REF ($loc):"
        git diff --stat "$REF" -- "$loc" || true
        git diff "$REF" -- "$loc" || true
      fi
    fi
  else
    echo ""
    echo "Mapped path (local $loc vs upstream $up at $REF):"
    if [ -n "$PREVIEW_WORK" ]; then
      preview_mapped_local "$up" "$loc" "$PREVIEW_WORK"
    fi
  fi
  echo ""
done
IFS=' '

if [ "$APPLY" -eq 0 ]; then
  echo "=== Preview complete ==="
  echo "To apply upstream files into this repo:"
  echo "  bash scripts/sync-starterkit.sh --apply"
  echo ""
  echo "After apply: review git status, resolve conflicts (consultancy customisations win), commit."
  exit 0
fi

# --- Apply ---
if [ -z "${GIT_ALLOW_DIRTY:-}" ]; then
  if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
    echo "error: working tree is not clean. Commit or stash changes, or set GIT_ALLOW_DIRTY=1." >&2
    exit 1
  fi
fi

echo "=== WARNING: .github/workflows/ ==="
echo "Upstream CI assumes kit-repo layout (no src/). Consumer apps use root src/ + pnpm-lock.yaml."
echo "Review every workflow file for secrets, vars, and scaffold_dir before committing."
echo ""

TMPDIR="${TMPDIR:-/tmp}"
WORK="$(mktemp -d "${TMPDIR}/starterkit-sync.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT

apply_pair() {
  up="$1"
  loc="$2"
  extract_root="$WORK/extract"

  rm -rf "$extract_root"
  mkdir -p "$extract_root"

  if ! git archive "$REF" "$up" 2>/dev/null | tar -x -C "$extract_root" 2>/dev/null; then
    echo "warning: could not extract '$up' from $REF — skipping" >&2
    return 0
  fi

  src="$extract_root/$up"
  if [ ! -e "$src" ]; then
    src="$extract_root/${up%/}"
  fi
  if [ ! -e "$src" ]; then
    echo "warning: extracted path missing for '$up' — skipping" >&2
    return 0
  fi

  dest="$ROOT/$loc"
  if [ -f "$src" ]; then
    mkdir -p "$(dirname "$dest")"
    cp "$src" "$dest"
    echo "applied file: $loc"
  elif [ -d "$src" ]; then
    mkdir -p "$dest"
    cp -R "$src/." "$dest/"
    echo "applied dir:  $loc"
  else
    echo "warning: unsupported type for '$up' — skipping" >&2
  fi
}

echo "=== Applying from $REF ==="
IFS='
'
for pair in $SYNC_PAIRS; do
  [ -z "$pair" ] && continue
  up="${pair%%|*}"
  loc="${pair#*|}"
  apply_pair "$up" "$loc"
done
IFS=' '

printf '%s\n' "$NEW_SHA" > "$VERSION_FILE"
echo ""
echo "Wrote $VERSION_FILE -> $NEW_SHA"
echo "=== Apply complete ==="
echo "Next: git status && git diff"
echo "Commit on a branch when satisfied (e.g. chore/sync-starterkit-$(date +%Y-%m-%d))."
