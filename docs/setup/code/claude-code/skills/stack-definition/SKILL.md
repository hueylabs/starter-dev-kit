---
name: stack-definition
description: Define stack and write docs/setup/_artifacts/STACK.md under the project root. Security-first stack interview.
---

# Stack Definition (plugin)

## Project root

Use `project_root` from manifest if set; else ask / cwd.

## Outputs (under project root)

- `docs/setup/_artifacts/STACK.md` (includes `scaffold.manifest` + `scaffold.snippets`)
- `.cursor/rules/stacks/<profile>.mdc` if no bundled profile (after kit install; during kickoff-only, document intended profile and defer custom `.mdc` until start-project if needed)
- `.env.example` delta (placeholders only)

## Read first

- Project brief under project root
- `references/templates/STACK.md.example`
- `references/companions/stack-definition.profile-questions.md` / `profile-questions.md`
- `references/guardrails.md`

Catalog profile paths in STACK should point at kit paths (`docs/setup/_resources/stack/scaffolds/<profile>/…`) that exist **after** start-project installs the kit. During interview, still write the correct `scaffold.manifest` / `scaffold.snippets` values from the example template.

## Interview

One question at a time — see `profile-questions.md`.

## Security

- Server-side auth — G-AUTH-001
- Shared rate-limit store when scaled — G-RL-001
- Stateless app; pooled DB — G-SCALE-001, G-SCALE-002
- Public vs private env — G-SEC-001
- SCP hard-stops: `references/security-challenge.md`
