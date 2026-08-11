# source — maintainers only

**Do not start here.** Users: pick a channel in [`../../README.md`](../../README.md).

This folder is the **canonical kickoff engine** (guardrails, output contract, skill bodies, distribution snippets). Edit here, then run:

```bash
pnpm sync:kickoff-distributions
```

See [`../maintaining-distributions.md`](../maintaining-distributions.md).

| Path | Role |
|------|------|
| `guardrails.md` | Security Challenge Protocol + G-* registry |
| `kickoff-output-bundle.md` | Artifact paths + MVE / `build_ready` |
| `skills/` | Canonical interview skill logic |
| `distributions/` | Condensed files copied into channel packs |
