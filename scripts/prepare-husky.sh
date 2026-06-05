#!/usr/bin/env bash
# Run Husky only in a git clone (.git at package root).
set -eu
if [ -d .git ] && command -v husky >/dev/null 2>&1; then
  husky
fi
