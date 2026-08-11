# SvelteKit scaffold pack (sveltekit-neon-kinde-do)

Shipped under `docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/`. Materialized into your app via **`pnpm bootstrap`** after kickoff writes `STACK.md`.

**New project:** [docs/setup/README.md](../../../../../README.md) · [Stack profiles](../../../profiles/README.md) · [App bootstrap skill](../../../../source/skills/app-bootstrap/SKILL.md).

## Bootstrap (recommended)

```bash
# After scaffold gate passes (STACK.md + brief draft|active)
pnpm bootstrap

# Maintainer preview only (bypasses gate)
pnpm bootstrap -- --dry-run --skip-kickoff-gate --profile sveltekit-neon-kinde-do
```

Bootstrap runs `framework_cli` (SvelteKit), copies this `files/` tree, installs manifest dependencies, and copies kit `scripts/ci/` when missing. Full MVE (`build_ready`) is required before feature BUILD, not before this skeleton.

## Manual copy (fallback)

From your app folder after `pnpm create svelte@latest`:

```bash
SCAFFOLD=/path/to/starter-dev-kit/docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files

cp $SCAFFOLD/eslint.config.js .
cp $SCAFFOLD/commitlint.config.cjs .
# ... merge package.json.example, copy src/, tests/, scripts/ per project-scaffold.mdc
```

## Supply-chain bootstrap

1. **Socket Firewall** — `sfw pnpm install` / `sfw pnpm add`
2. **`pnpm-workspace.yaml`** — `minimumReleaseAge: 1440`
3. **`pnpm approve-builds`** — commit lockfile + workspace together
4. **GitHub secret** `SOCKET_SECURITY_API_KEY` for Socket CLI in CI

## Dev security preflight

`pnpm dev` runs static audit + `tests/security/` when wired via `vite.config.ts` + `securityPreflightPlugin()`. See [dev-security-preflight.md](../../../../guides/dev-security-preflight.md).

## Canonical patterns

- Snippets index: [snippets/sveltekit-neon-kinde-do.md](../../../snippets/sveltekit-neon-kinde-do.md)
- Rules index: [`.cursor/rules/_snippets.mdc`](../../../../../../.cursor/rules/_snippets.mdc)
- Stack rule: [stacks/sveltekit-neon-kinde-do.mdc](../../../../../../.cursor/rules/stacks/sveltekit-neon-kinde-do.mdc)
