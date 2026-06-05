# Profile snippets

Canonical security patterns per stack profile. The active file is set in `docs/setup/artifacts/STACK.md`:

```yaml
scaffold:
  snippets: docs/setup/stack/snippets/<profile>.md
```

Agents and [`_snippets.mdc`](../../../../.cursor/rules/_snippets.mdc) resolve snippets from the active profile — not from a single framework-specific file.

| Profile | Snippets |
|---------|----------|
| Catalog | Pre-built `snippets/<profile>.md` in this repo |
| Custom | Generated at kickoff by **stack-definition** into consumer repo |
