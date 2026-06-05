# Profile scaffolds

Each catalog profile has a **`manifest.yaml`** and optional **`files/`** tree. [`scripts/bootstrap-app.sh`](../../../../scripts/bootstrap-app.sh) reads `docs/setup/artifacts/STACK.md` and applies the matching pack.

**Gate:** bootstrap is blocked until brief `status: active`, `kickoff-manifest.yaml` → `build_ready`, and each P0 has a threat model (`scripts/scaffold/check-kickoff-gate.py`). Same rule as BUILD in [`docs/setup/README.md`](../../README.md).

| Profile | Pack |
|---------|------|
| `governance-only` | No-op (kit maintenance) |
| `sveltekit-neon-kinde-do` | Full security baseline (migrated from legacy `templates/`) |
| Other catalog profiles | Framework CLI + folder tree + security stubs |

**Custom profiles:** stack-definition generates `scaffolds/<slug>/` from [`_template/`](_template/) at kickoff.

**Snippets:** [`../snippets/`](../snippets/) — canonical code patterns per profile (agents read via `STACK.md`).

See [`manifest.schema.yaml`](manifest.schema.yaml) and [`../profiles/README.md`](../profiles/README.md).
