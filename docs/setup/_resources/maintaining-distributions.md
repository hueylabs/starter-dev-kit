# Maintaining kickoff distributions

**Who:** Kit maintainers.  
**What:** Keep Claude Code plugin + Claude.ai + ChatGPT knowledge packs identical to `source`.  
**When:** Any change to templates, guardrails, output bundle, skill companions, or scaffold version.  
**Why:** Users who never clone the kit still need accurate rules.

---

## Canonical vs distribution

| Edit here (`docs/setup/_resources/source/`) | Synced to (do not hand-edit) |
|----------------------------------|------------------------------|
| `guardrails.md`, `kickoff-output-bundle.md` | `code/claude-code/references/`, `claude/knowledge/`, `chatgpt/knowledge/` |
| `distributions/*` | same |
| `skills/**` companions | plugin skill folders + knowledge packs |
| `docs/setup/_artifacts/**/_template.md`, `stack/*.example` | same (via sync script) |

Plugin `skills/*/SKILL.md` wrappers live under `code/claude-code/` (plugin-relative paths).

**Users never open `source/`.** Start at [setup README](../README.md).

---

## Commands

```bash
pnpm sync:kickoff-distributions
pnpm check:kickoff-distributions
```

---

## Release checklist

- [ ] Update files under `docs/setup/_resources/source/` (and templates/examples as needed)
- [ ] Run `pnpm sync:kickoff-distributions`
- [ ] If scaffold behavior changed: bump `code/claude-code/KIT_VERSION` and `plugin.json` `version`
- [ ] Note Claude.ai / ChatGPT knowledge re-upload in CHANGELOG
- [ ] CI job **Kickoff distributions** green

---

## Related

- Sync script: [`scripts/sync-kickoff-distributions.sh`](../../../scripts/sync-kickoff-distributions.sh)
- `source` README: [`source/README.md`](source/README.md)
