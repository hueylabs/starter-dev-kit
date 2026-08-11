# Profile: governance-only

**Slug:** `governance-only`  
**Bundled rule:** [`.cursor/rules/stacks/governance-only.mdc`](../../../../.cursor/rules/stacks/governance-only.mdc)

## When to use

- **This kit repo** — maintain rules, docs, and skills only (no consumer app in-repo).
- **New project** — install governance, run kickoff, bootstrap the app later with a [stack profile](README.md).
- **Any framework** — you have not chosen SvelteKit/Next/etc. yet, or you use a stack without a bundled profile doc.

Does **not** run app bootstrap. Kit repo needs only `pnpm install` (Husky).

---

## STACK.md

Kickoff or stack-definition skill writes this to `docs/setup/_artifacts/STACK.md`:

```yaml
profile: governance-only

framework: null
runtime: null
language: TypeScript
auth: null
database: null
hosting: null
packageManager: pnpm
observability: null

rateLimit:
  store: null
  config: docs/setup/_artifacts/rate-limits.yaml

paths:
  serverEntry: null
  authHelper: null
  envModule: null
  snippetsRule: .cursor/rules/_snippets.mdc

agents:
  auth: null
  infra: null
  conditional: []
```

Set brief `stack_profile: governance-only` to match.

---

## Setup (kit repo or consumer)

### 1. Governance kit only

```bash
# Consumer: copy into your project folder
cp -r "$REPO/.cursor" "$APP/"
cp -r "$REPO/.github" "$APP/"
cp -r "$REPO/docs" "$APP/"
cp "$REPO/.env.example" "$APP/"
cp "$REPO/.gitleaks.toml" "$APP/"
cp "$REPO/SECURITY.md" "$APP/"
cp "$REPO/AGENTS.md" "$APP/"
```

### 2. Kit repo maintainer (optional)

```bash
cd starter-dev-kit
corepack enable
pnpm install          # Husky + Gitleaks pre-commit only
brew install gitleaks
```

No app scaffold required for lean maintenance.

### 3. Kickoff

Run [Claude skills](../../source/skills/README.md) or [Cursor kickoff](../../../code/cursor/cursor-kickoff.md). Threat models and rate limits still apply to P0 features even before app code exists.

### 4. Switch profile when app stack is chosen

When you pick e.g. `nextjs-neon-clerk-vercel`, update `docs/setup/_artifacts/STACK.md` `profile`, add or generate `stacks/<profile>.mdc`, and follow that profile doc’s **App bootstrap** section.

---

## Env vars

Use root `.env.example` placeholders only after you bootstrap an app. Until then, no app `.env` is required.

---

## What you do not need

| Skip | Why |
|------|-----|
| App bootstrap | `pnpm bootstrap` per profile after kickoff |
| Vendor accounts (Kinde, Neon, …) | Parallel track — not blocking kickoff |
| `src/` in kit repo | Governance-only |

---

## Scaling

No app stack — apply universal guidance only until a profile is chosen:

- [`scaling.mdc`](../../../../.cursor/rules/scaling.mdc) — statelessness, pooling, caching, growth stages
- [`docs/operations/scaling.md`](../../../operations/scaling.md) — capacity worksheet and load-test procedure

When you switch to a concrete profile, follow that profile's § Scaling section and generate `stacks/<profile>.mdc` §16 during stack-definition.
