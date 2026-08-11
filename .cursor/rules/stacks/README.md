# Stack security profiles

Implementation details for [`security-core.mdc`](../security-core.mdc) live here. Each file
matches a `profile` value in [`docs/setup/_artifacts/STACK.md`](../../../docs/setup/_resources/stack/STACK.md.example) (template:
[`docs/setup/_resources/stack/STACK.md.example`](../../../docs/setup/_resources/stack/STACK.md.example)).

| Profile file | `STACK.md` profile | When to use |
|--------------|-------------------|-------------|
| `governance-only.mdc` | `governance-only` | Rules + kickoff only; no app stack yet ([`profiles/governance-only.md`](../../../docs/setup/_resources/stack/profiles/governance-only.md)) |
| `sveltekit-neon-kinde-do.mdc` | `sveltekit-neon-kinde-do` | SvelteKit, Kinde, Neon, DO ([`profiles/sveltekit-neon-kinde-do.md`](../../../docs/setup/_resources/stack/profiles/sveltekit-neon-kinde-do.md)) |
| `_profile-template.mdc` | (your profile) | Copy when stack-definition generates a custom profile |

**Full catalog:** [`docs/setup/_resources/stack/profiles/README.md`](../../../docs/setup/_resources/stack/profiles/README.md)

**Cursor activation:** Profiles apply by `globs` in each `.mdc` file — Cursor does not read `STACK.md` to enable rules. Keep **one** app stack profile with overlapping `src/**` globs per project. At kickoff, generate or copy the matching `stacks/<profile>.mdc` and remove or disable other app profiles (e.g. rename `_profile-template.mdc` or leave `globs: []` until filled).

## Adding a profile

1. Copy [`_profile-template.mdc`](_profile-template.mdc) or `sveltekit-neon-kinde-do.mdc` → `your-profile.mdc`.
2. Replace vendor sections; keep section numbers aligned with `security-core.mdc` for cross-references.
3. Set `globs` to paths that exist in that framework.
4. Set `profile` in `docs/setup/_artifacts/STACK.md` and brief `stack_profile` frontmatter to match.

## Governance kit without reference app

Install per [docs/setup/README.md](../../../docs/setup/README.md). Omit Svelte-specific rules (`sveltekit-patterns.mdc`, etc.) when not using the reference profile — or add a profile `.mdc` for your stack.
