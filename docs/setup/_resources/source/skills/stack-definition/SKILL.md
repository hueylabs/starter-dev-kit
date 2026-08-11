---
name: stack-definition
description: Define user stack and write docs/setup/_artifacts/STACK.md plus optional profile .mdc. Security-first stack interview.
---

# Stack Definition skill

## Outputs

- `docs/setup/_artifacts/STACK.md` (includes `scaffold.manifest` + `scaffold.snippets`)
- `.cursor/rules/stacks/<profile>.mdc` if no bundled profile
- **Custom profile only:** `docs/setup/_resources/stack/scaffolds/<slug>/manifest.yaml` + minimal `files/` from `scaffolds/_template/`
- **Custom profile only:** `docs/setup/_resources/stack/snippets/<slug>.md` stub
- `.env.example` delta (placeholders only)

## Read first

- `docs/setup/_artifacts/project-brief/project-brief.md` (P0, data model, integrations)
- `docs/setup/_resources/stack/profiles/README.md` — match user stack to a profile doc; copy YAML target
- `docs/setup/_resources/stack/STACK.md.example`
- `.cursor/rules/stacks/README.md`

## Interview blocks

One question at a time — see `profile-questions.md`.

## Security constraints

- Server-side auth verification (no client-only gates) — G-AUTH-001
- Shared rate-limit store when horizontally scaled — G-RL-001
- Stateless app tier; pooled DB connections — G-SCALE-001, G-SCALE-002
- Public vs private env convention documented — G-SEC-001
- Add `D-xxx` in brief; set `stack_profile` to match `profile`

## Security Challenge Protocol

Flag weak choices (e.g. in-memory rate limits in production, secrets in `NEXT_PUBLIC_*`, no auth on mutations). Require acceptance with compensating controls before writing final `STACK.md`.

## Profile generation

**Catalog match:** set `profile` to doc slug; write `scaffold.manifest` and `scaffold.snippets` pointing at bundled `docs/setup/_resources/stack/scaffolds/<profile>/` and `docs/setup/_resources/stack/snippets/<profile>.md`. Validate manifest file exists.

**Custom stack (no catalog match):**

1. Copy `_profile-template.mdc` → `.cursor/rules/stacks/<slug>.mdc`; fill §1–9; set `globs` to project paths.
2. Copy `scaffolds/_template/manifest.yaml` → `scaffolds/<slug>/manifest.yaml`; set `profile`, `framework_cli`, deps from interview.
3. Copy `scaffolds/_template/files/` → `scaffolds/<slug>/files/`.
4. Generate `snippets/<slug>.md` with auth path, env module, rate-limit hook from `STACK.md` `paths`.
5. Record `D-xxx` in brief for custom profile choice.

**STACK.md scaffold block (required):**

```yaml
scaffold:
  manifest: docs/setup/_resources/stack/scaffolds/<profile>/manifest.yaml
  snippets: docs/setup/_resources/stack/snippets/<profile>.md
```
