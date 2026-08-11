# Integration tests (optional)

Vitest specs that exercise multiple layers together (e.g. route handler + service + test DB).

The template ships `tests/unit/`, `tests/security/`, `tests/e2e/`, and `tests/a11y/` by default. Add `*.test.ts` files here when you need integration coverage beyond unit tests.

Remove `isomorphic-dompurify` from `package.json` if you do not use rich text (`{@html}`) — see **Rich Text & Content** agent.
