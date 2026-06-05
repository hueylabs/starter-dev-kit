# Stack security profiles

Implementation details for [`security-core.mdc`](../security-core.mdc) live here. Each file
matches a `profile` value in [`docs/setup/artifacts/STACK.md`](../../../docs/setup/stack/STACK.md.example) (template:
[`docs/setup/stack/STACK.md.example`](../../../docs/setup/stack/STACK.md.example)).

| Profile file | `STACK.md` profile | When to use |
|--------------|-------------------|-------------|
| `governance-only.mdc` | `governance-only` | Rules + kickoff only; no app stack yet ([`profiles/governance-only.md`](../../../docs/setup/stack/profiles/governance-only.md)) |
| `sveltekit-neon-kinde-do.mdc` | `sveltekit-neon-kinde-do` | SvelteKit, Kinde, Neon, DO ([`profiles/sveltekit-neon-kinde-do.md`](../../../docs/setup/stack/profiles/sveltekit-neon-kinde-do.md)) |
| `_profile-template.mdc` | (your profile) | Copy when stack-definition generates a custom profile |

**Full catalog:** [`docs/setup/stack/profiles/README.md`](../../../docs/setup/stack/profiles/README.md)

## Adding a profile

1. Copy [`_profile-template.mdc`](_profile-template.mdc) or `sveltekit-neon-kinde-do.mdc` → `your-profile.mdc`.
2. Replace vendor sections; keep section numbers aligned with `security-core.mdc` for cross-references.
3. Set `globs` to paths that exist in that framework.
4. Set `profile` in `docs/setup/artifacts/STACK.md` and brief `stack_profile` frontmatter to match.

## Governance kit without reference app

Install per [docs/setup/README.md](../../../docs/setup/README.md). Omit Svelte-specific rules (`sveltekit-patterns.mdc`, etc.) when not using the reference profile — or add a profile `.mdc` for your stack.
