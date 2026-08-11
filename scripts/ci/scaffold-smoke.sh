#!/usr/bin/env bash
# Bootstrap a stack profile into a throwaway directory and run its quality gates — proves the
# scaffold `files/` pack is actually installable, type-checks, lints, tests, and builds (not
# just "the manifest is well-formed"). Run from CI (see .github/workflows/ci.yml scaffold-smoke)
# or locally before editing a profile's files/ pack.
#
# Usage:
#   scripts/ci/scaffold-smoke.sh [PROFILE] [OUTPUT_DIR]
#
#   PROFILE      Scaffold profile slug (default: sveltekit-neon-kinde-do)
#   OUTPUT_DIR   Throwaway app directory (default: $RUNNER_TEMP/scaffold-smoke or a mktemp dir)
#
# Never writes a .env file — all required env vars are CI placeholders exported directly into
# this process, so nothing secret-shaped ends up on disk or in uploaded artifacts.
set -euo pipefail

PROFILE="${1:-sveltekit-neon-kinde-do}"
OUT_DIR="${2:-${RUNNER_TEMP:-}}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
KIT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

if [[ -z "$OUT_DIR" ]]; then
  OUT_DIR="$(mktemp -d)/scaffold-smoke"
else
  OUT_DIR="${OUT_DIR%/}/scaffold-smoke-${PROFILE}"
fi

# Prefer the maintainer venv (scripts/scaffold/.venv) for PyYAML if it exists; otherwise fall
# back to whatever python3 is on PATH (CI installs pyyaml with pip before calling this script).
VENV_BIN="$KIT_ROOT/scripts/scaffold/.venv/bin"
if [[ -x "$VENV_BIN/python3" ]]; then
  echo "→ Using scaffold venv: $VENV_BIN"
  export PATH="$VENV_BIN:$PATH"
fi

echo "→ Python: $(python3 --version)"
python3 -c "import yaml" 2>/dev/null || {
  echo "error: PyYAML not importable — pip install pyyaml first" >&2
  exit 1
}

rm -rf "$OUT_DIR"
mkdir -p "$(dirname "$OUT_DIR")"

echo "→ Bootstrapping profile '${PROFILE}' into ${OUT_DIR}"
bash "$KIT_ROOT/scripts/bootstrap-app.sh" \
  --profile "$PROFILE" \
  --app-root "$OUT_DIR" \
  --force \
  --skip-kickoff-gate \
  --skip-install

if [[ ! -f "$OUT_DIR/package.json" ]]; then
  echo "error: no package.json in ${OUT_DIR} after bootstrap — scaffold copy failed" >&2
  exit 1
fi

echo "→ Installing dependencies in ${OUT_DIR}"
cd "$OUT_DIR"
pnpm install

# CI placeholder secrets — never real credentials. Server-only Kinde vars per env.ts
# (no PUBLIC_KINDE_* — those were retired when Kinde config moved fully server-side).
# Recommended local mode: PKCE=true, no client secret.
export NODE_ENV="test"
export DATABASE_URL="postgresql://user:pass@localhost:5432/ci?sslmode=require"
export KINDE_CLIENT_ID="ci-scaffold-smoke-client"
export KINDE_ISSUER_URL="https://ci-scaffold-smoke.kinde.com"
unset KINDE_CLIENT_SECRET || true
export KINDE_REDIRECT_URL="http://localhost:5173/api/auth/kinde_callback"
export KINDE_POST_LOGOUT_REDIRECT_URL="http://localhost:5173"
export KINDE_AUTH_WITH_PKCE="true"
export UPSTASH_REDIS_REST_URL="https://example.upstash.io"
export UPSTASH_REDIS_REST_TOKEN="ci-scaffold-smoke-token"
export IP_HASH_SECRET="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

echo "→ pnpm check"
pnpm check

echo "→ pnpm lint"
pnpm lint

echo "→ pnpm test"
pnpm test

echo "→ pnpm build"
# Production env parse requires ADDRESS_HEADER + KINDE_AUDIENCE (see env.ts).
export NODE_ENV="production"
export ADDRESS_HEADER="X-Forwarded-For"
export KINDE_AUDIENCE="https://ci-scaffold-smoke.example.com/api"
pnpm build

echo ""
echo "✅ scaffold smoke passed for profile '${PROFILE}' (${OUT_DIR})"
