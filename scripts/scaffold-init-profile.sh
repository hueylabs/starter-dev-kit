#!/usr/bin/env bash
# Maintainer: scaffold catalog profile pack (doc + manifest + snippets stub).
# Usage: bash scripts/scaffold-init-profile.sh <kebab-slug>
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="${1:-}"

die() { echo "scaffold-init-profile: $*" >&2; exit 1; }

[[ -n "$SLUG" ]] || die "usage: $0 <profile-slug>"
[[ "$SLUG" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || die "slug must be kebab-case"

PROFILES="$ROOT/docs/setup/_resources/stack/profiles"
SCAFFOLDS="$ROOT/docs/setup/_resources/stack/scaffolds"
SNIPPETS="$ROOT/docs/setup/_resources/stack/snippets"
STACKS="$ROOT/.cursor/rules/stacks"

[[ ! -e "$SCAFFOLDS/$SLUG" ]] || die "scaffold already exists: $SCAFFOLDS/$SLUG"

mkdir -p "$SCAFFOLDS/$SLUG/files/src/lib/server" "$SCAFFOLDS/$SLUG/files/tests/security"
cp "$SCAFFOLDS/_template/files/src/lib/server/env.ts" "$SCAFFOLDS/$SLUG/files/src/lib/server/env.ts"
cp "$SCAFFOLDS/_template/files/tests/security/.gitkeep" "$SCAFFOLDS/$SLUG/files/tests/security/.gitkeep"

sed "s/REPLACE_ME/$SLUG/g" "$SCAFFOLDS/_template/manifest.yaml" > "$SCAFFOLDS/$SLUG/manifest.yaml"

cat > "$SNIPPETS/$SLUG.md" <<EOF
# Snippets: $SLUG

Custom/catalog profile — fill auth, env, and rate-limit patterns during BUILD.

| Concern | Path |
|---------|------|
| Env | See STACK.md \`paths.envModule\` |
| Auth | See STACK.md \`paths.authHelper\` |

Stack rule: \`.cursor/rules/stacks/$SLUG.mdc\`
EOF

if [[ ! -f "$PROFILES/$SLUG.md" ]]; then
  cat > "$PROFILES/$SLUG.md" <<EOF
# Profile: $SLUG

> Maintainer draft — complete App bootstrap, env vars, and agent routing.

\`\`\`yaml
profile: $SLUG
scaffold:
  manifest: docs/setup/_resources/stack/scaffolds/$SLUG/manifest.yaml
  snippets: docs/setup/_resources/stack/snippets/$SLUG.md
\`\`\`

## App bootstrap

\`\`\`bash
pnpm bootstrap -- --profile $SLUG
\`\`\`

See [\`scaffolds/README.md\`](../scaffolds/README.md) and [\`profiles/README.md\`](README.md).
EOF
fi

if [[ ! -f "$STACKS/$SLUG.mdc" ]]; then
  cp "$STACKS/_profile-template.mdc" "$STACKS/$SLUG.mdc"
  echo "Created $STACKS/$SLUG.mdc — fill §1–9"
fi

echo "Created scaffold pack for $SLUG"
echo "  $SCAFFOLDS/$SLUG/"
echo "  $SNIPPETS/$SLUG.md"
echo "  $PROFILES/$SLUG.md (if new)"
