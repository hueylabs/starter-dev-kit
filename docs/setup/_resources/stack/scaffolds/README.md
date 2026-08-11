# Profile scaffolds

> **What:** Bootstrap **packs** — a `manifest.yaml` plus optional `files/` tree that becomes your empty app (routes, auth stubs, tests, CI hooks).  
> **Why:** `pnpm buildproject` copies governance kit **and** applies the scaffold matching your `STACK.md` profile — one command instead of manual setup.  
> **When:** Step 5 (`pnpm buildproject`) after STACK + brief (`draft` or `active`). You do not run scaffolds directly unless re-bootstrapping.

```
STACK.md (profile) → manifest.yaml → files copied to app root
```

[`scripts/bootstrap-app.sh`](../../../../scripts/bootstrap-app.sh) reads `docs/setup/_artifacts/STACK.md` and applies the matching pack. **`buildproject`** calls bootstrap internally.

**Scaffold gate:** `STACK.md` + brief `status: draft` **or** `active` (`check-kickoff-gate.py --mode scaffold`). Full MVE (`build_ready`, P0 threat models, rate-limits) is required before **feature BUILD**, not before skeleton generation.

---

## Catalog packs

| Profile | Pack |
|---------|------|
| `governance-only` | No-op (kit maintenance) |
| `sveltekit-neon-kinde-do` | Full security baseline |
| Other catalog profiles | Framework CLI + folder tree + security stubs |

**Custom profiles:** stack-definition generates `scaffolds/<slug>/` from [`_template/`](_template/) at kickoff.

---

## Snippets vs scaffolds

| | Scaffolds | Snippets |
|--|-----------|----------|
| **Creates** | Files on disk (`src/`, `tests/`, etc.) | Reference patterns for agents |
| **When** | Step 5 bootstrap | During BUILD feature work |
| **Docs** | This folder | [`../snippets/README.md`](../snippets/README.md) |

---

See [`manifest.schema.yaml`](manifest.schema.yaml) and [`../profiles/README.md`](../profiles/README.md).
