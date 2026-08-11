#!/usr/bin/env bash
# Sync canonical kickoff sources (source) into Claude Code plugin + Claude.ai + ChatGPT knowledge.
# Usage:
#   bash scripts/sync-kickoff-distributions.sh          # write distributions
#   bash scripts/sync-kickoff-distributions.sh --check  # exit 1 if drift
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHECK=0
if [[ "${1:-}" == "--check" ]]; then
  CHECK=1
fi

SRC="$ROOT/docs/setup/_resources/source"
PLUGIN_REF="$ROOT/docs/setup/code/claude-code/references"
CLAUDE_KNOWLEDGE="$ROOT/docs/setup/claude/knowledge"
CHATGPT_KNOWLEDGE="$ROOT/docs/setup/chatgpt/knowledge"
PLUGIN_SKILLS="$ROOT/docs/setup/code/claude-code/skills"
STAGING="$(mktemp -d)"
trap 'rm -rf "$STAGING"' EXIT

mkdir -p "$STAGING/references/templates" "$STAGING/references/companions"

copy_req() {
  local src="$1"
  local dest="$2"
  if [[ ! -f "$src" ]]; then
    echo "error: missing canonical source: $src" >&2
    exit 1
  fi
  mkdir -p "$(dirname "$dest")"
  cp "$src" "$dest"
}

# --- Core docs ---
copy_req "$SRC/guardrails.md" "$STAGING/references/guardrails.md"
copy_req "$SRC/kickoff-output-bundle.md" "$STAGING/references/kickoff-output-bundle.md"
copy_req "$SRC/distributions/security-challenge.md" "$STAGING/references/security-challenge.md"
copy_req "$SRC/distributions/agents-build-steps.md" "$STAGING/references/agents-build-steps.md"

# --- Templates / examples ---
copy_req "$ROOT/docs/setup/_artifacts/project-brief/_template.md" "$STAGING/references/templates/project-brief._template.md"
copy_req "$ROOT/docs/setup/_artifacts/threat-models/_template.md" "$STAGING/references/templates/threat-models._template.md"
copy_req "$ROOT/docs/setup/_artifacts/plans/_template.md" "$STAGING/references/templates/plans._template.md"
copy_req "$ROOT/docs/setup/_resources/stack/STACK.md.example" "$STAGING/references/templates/STACK.md.example"
copy_req "$ROOT/docs/setup/_resources/stack/rate-limits.yaml.example" "$STAGING/references/templates/rate-limits.yaml.example"
copy_req "$ROOT/docs/setup/_resources/stack/kickoff-manifest.yaml.example" "$STAGING/references/templates/kickoff-manifest.yaml.example"

if [[ -f "$ROOT/docs/setup/_artifacts/project-brief/example-team-tasks.md" ]]; then
  copy_req "$ROOT/docs/setup/_artifacts/project-brief/example-team-tasks.md" \
    "$STAGING/references/templates/example-team-tasks.md"
fi

# --- Skill companions ---
copy_req "$SRC/skills/project-brief/section-interview.md" \
  "$STAGING/references/companions/project-brief.section-interview.md"
copy_req "$SRC/skills/stack-definition/profile-questions.md" \
  "$STAGING/references/companions/stack-definition.profile-questions.md"
copy_req "$SRC/skills/rate-limit-config/tier-defaults.md" \
  "$STAGING/references/companions/rate-limit-config.tier-defaults.md"
copy_req "$SRC/skills/threat-modeller/stride-checklist.md" \
  "$STAGING/references/companions/threat-modeller.stride-checklist.md"
copy_req "$SRC/skills/guardrail-validator/activation-checklist.md" \
  "$STAGING/references/companions/guardrail-validator.activation-checklist.md"
copy_req "$SRC/skills/kickoff-orchestrator/pipeline-state.md" \
  "$STAGING/references/companions/kickoff-orchestrator.pipeline-state.md"

echo "# Synced by scripts/sync-kickoff-distributions.sh — do not hand-edit" > "$STAGING/references/SYNC_NOTICE.md"
date -u +"%Y-%m-%dT%H:%M:%SZ" > "$STAGING/references/SYNC_TIMESTAMP.txt"

install_tree() {
  local src="$1"
  local dest="$2"
  rm -rf "$dest"
  mkdir -p "$(dirname "$dest")"
  cp -R "$src" "$dest"
}

if [[ "$CHECK" -eq 1 ]]; then
  for dest in "$PLUGIN_REF" "$CLAUDE_KNOWLEDGE" "$CHATGPT_KNOWLEDGE"; do
    if [[ ! -d "$dest" ]]; then
      echo "error: distributions missing ($dest) — run: bash scripts/sync-kickoff-distributions.sh" >&2
      exit 1
    fi
  done
  cmp_refs() {
    local label="$1"
    local dest="$2"
    local tmp_a tmp_b
    tmp_a="$(mktemp -d)"
    tmp_b="$(mktemp -d)"
    cp -R "$STAGING/references/." "$tmp_a/"
    cp -R "$dest/." "$tmp_b/"
    rm -f "$tmp_a/SYNC_TIMESTAMP.txt" "$tmp_b/SYNC_TIMESTAMP.txt"
    if ! diff -rq "$tmp_a" "$tmp_b" >/dev/null; then
      echo "error: $label is out of sync with docs/setup/_resources/source" >&2
      diff -rq "$tmp_a" "$tmp_b" >&2 || true
      rm -rf "$tmp_a" "$tmp_b"
      exit 1
    fi
    rm -rf "$tmp_a" "$tmp_b"
  }
  cmp_refs "docs/setup/code/claude-code/references" "$PLUGIN_REF"
  cmp_refs "docs/setup/claude/knowledge" "$CLAUDE_KNOWLEDGE"
  cmp_refs "docs/setup/chatgpt/knowledge" "$CHATGPT_KNOWLEDGE"
  echo "OK: kickoff distributions match docs/setup/_resources/source"
  exit 0
fi

install_tree "$STAGING/references" "$PLUGIN_REF"
install_tree "$STAGING/references" "$CLAUDE_KNOWLEDGE"
install_tree "$STAGING/references" "$CHATGPT_KNOWLEDGE"

mirror_companion() {
  local src_name="$1"
  local skill_dir="$2"
  local dest_name="$3"
  local src="$PLUGIN_REF/companions/$src_name"
  local dest="$PLUGIN_SKILLS/$skill_dir/$dest_name"
  mkdir -p "$(dirname "$dest")"
  cp "$src" "$dest"
}

mirror_companion "project-brief.section-interview.md" "project-brief" "section-interview.md"
mirror_companion "stack-definition.profile-questions.md" "stack-definition" "profile-questions.md"
mirror_companion "rate-limit-config.tier-defaults.md" "rate-limit-config" "tier-defaults.md"
mirror_companion "threat-modeller.stride-checklist.md" "threat-modeller" "stride-checklist.md"
mirror_companion "guardrail-validator.activation-checklist.md" "guardrail-validator" "activation-checklist.md"
mirror_companion "kickoff-orchestrator.pipeline-state.md" "kickoff" "pipeline-state.md"

echo "Synced kickoff distributions →"
echo "  $PLUGIN_REF"
echo "  $CLAUDE_KNOWLEDGE"
echo "  $CHATGPT_KNOWLEDGE"
echo "  plugin skill companions"
