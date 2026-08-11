# Sync starter kit

**Who:** Developers maintaining an existing app who want newer rules, agents, CI, or docs from the upstream kit.

**What:** Guides `scripts/sync-starterkit.sh` — preview or apply governance updates from the starter-dev-kit remote.

**When:** After your app is shipped and stable. **Not** during initial setup — use `pnpm buildproject` for first install.

**Why:** The kit evolves (new agents, security rules, CI jobs). Sync pulls improvements without rebuilding your app from scratch.

---

## Prerequisites

- Your app repo has a `starterkit` git remote pointing at the kit repository
- You have reviewed [docs/setup/_resources/guides/starterkit-sync.md](../../docs/setup/_resources/guides/starterkit-sync.md)

---

## Execute

**Preview changes (safe — no writes):**

```bash
./scripts/sync-starterkit.sh
```

**Apply changes:**

```bash
./scripts/sync-starterkit.sh --apply
```

---

## After sync

1. Review the diff — especially `.cursor/rules/`, `.github/workflows/`, and `docs/operations/`
2. Run `pnpm install` if `package.json` changed
3. Run `pnpm check && pnpm test && pnpm audit:secrets`
4. Commit with a clear message: `chore: sync starter kit governance YYYY-MM-DD`

Do not blindly apply if you have custom stack profile rules — merge manually.
