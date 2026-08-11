# Contributing

Thank you for helping improve the Starter Dev Kit standards repo.

**Clone and develop:** see [README — Clone and develop](README.md#clone-and-develop-maintainers--developers).

## Security

- **Never commit** `.env`, API keys, tokens, or production connection strings.
- Before opening a PR, run: `pnpm audit:secrets` (full history; pre-commit hook scans staged files via Gitleaks)
- Report vulnerabilities via [GitHub Security Advisories](https://github.com/hueylabs/starter-dev-kit/security/advisories/new) — not public issues. See [SECURITY.md](SECURITY.md).

## Local-only paths

These are gitignored and must not be force-added unless intentional:

- `.cursor/plans/` — Cursor plan artifacts

## Keeping in sync with starterkit

**Consumer repos** (apps and consultancy projects) that installed the governance kit should stay current with governance and CI without re-copying the whole tree:

1. Add the upstream remote: `git remote add starterkit https://github.com/hueylabs/starter-dev-kit.git` then `git fetch starterkit`.
2. Run [`scripts/sync-starterkit.sh`](scripts/sync-starterkit.sh) (preview), then `--apply` after review.
3. Full workflow, path list, and CI caveats: [`docs/setup/_resources/guides/starterkit-sync.md`](docs/setup/_resources/guides/starterkit-sync.md).

**This template repo:** push changes to `main` here; consumers pull via the sync script. Maintainers use `origin` only — a second `starterkit` remote is not required.

## Kickoff distributions (Claude / ChatGPT / Code)

If you change kickoff templates, guardrails, skill companions, or `docs/setup/_resources/source/`:

1. Run `pnpm sync:kickoff-distributions`
2. Confirm `pnpm check:kickoff-distributions` passes (also enforced in CI)
3. Bump `docs/setup/code/claude-code/KIT_VERSION` and `plugin.json` `version` when scaffold behavior changes
4. Note Claude.ai / ChatGPT knowledge re-upload in the PR / CHANGELOG

Full checklist: [`docs/setup/_resources/maintaining-distributions.md`](docs/setup/_resources/maintaining-distributions.md).

## Pull requests

- Follow [Conventional Commits](https://www.conventionalcommits.org/) (see `.cursor/rules/git-and-pr.mdc`).
- Ensure CI passes (Gitleaks secret scan, kickoff distributions check, quality gates).
