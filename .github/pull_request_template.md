## Summary

<!-- What changed and why (1–3 sentences) -->

## Type of change

- [ ] feat
- [ ] fix
- [ ] chore / refactor
- [ ] security
- [ ] docs

## Checklist

- [ ] `pnpm check` and `pnpm lint` pass
- [ ] Tests added/updated (see `testing.mdc`)
- [ ] No secrets in diff; `.env.example` updated if env vars changed
- [ ] Auth + ownership checks on new mutations
- [ ] Zod validation on new inputs
- [ ] `CHANGELOG.md` updated (user-facing changes)

## Test plan

<!-- Steps reviewers can follow -->

## Security / privacy

- [ ] Threat model: `docs/setup/_artifacts/threat-models/<feature>.md` linked below, or N/A with justification
- [ ] Required controls from threat model implemented (if applicable)
- [ ] Pentest report: `docs/pentest-reports/<scope>-YYYY-MM-DD.md` linked, or N/A (pre-launch / major release only)
- [ ] Dependency changes reviewed (Dependency Reviewer checklist or Socket PR comment)
- [ ] New deps installed with `sfw pnpm add` (not plain `pnpm add`)
- [ ] `pnpm approve-builds` / lockfile updated if new packages or install scripts changed (or `skip-approve-builds-check` label with justification)

<!-- Link: docs/setup/_artifacts/threat-models/... — new third-party, auth, or PII -->
