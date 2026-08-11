# Stack profiles catalog

Pick a **profile doc** during kickoff (or before stack-definition skill). Each doc gives a ready-made `STACK.md` block, scaffold manifest, env vars, and agent routing. Bootstrap via `pnpm bootstrap` — see [`scaffolds/README.md`](../scaffolds/README.md).

**Lean default:** [`governance-only.md`](governance-only.md) — rules + docs only; you bring the app framework.

**Only `sveltekit-neon-kinde-do` ships a full working baseline** (87 files — routes, auth, rate
limits, tests, CI all wired). **Day-1 / weekend builders: pick this profile** if you want
`pnpm dev` with real routes after scaffold ([weekend-path.md](../../guides/weekend-path.md)).

Every other stack profile is a **lean/stub scaffold**: it configures the framework CLI and drops in
security rules/docs, but you still wire auth, DB, and routes yourself using the matching profile
doc and agents. `apply-manifest.py` prints a stub warning at bootstrap time for any profile below
`maturity: full`.

| Slug | Doc | Scaffold depth | Bundled `.mdc` | Typical use |
|------|-----|-----------------|----------------|-------------|
| `governance-only` | [governance-only.md](governance-only.md) | Rules/docs only (no app files) | Yes | Kit repo maintenance; any stack; kickoff before app exists |
| `sveltekit-neon-kinde-do` | [sveltekit-neon-kinde-do.md](sveltekit-neon-kinde-do.md) | **Full baseline** | Yes | SvelteKit + Kinde + Neon + DO + Upstash |
| `sveltekit-neon-kinde-vercel` | [sveltekit-neon-kinde-vercel.md](sveltekit-neon-kinde-vercel.md) | Lean/stub | Generate from template | SvelteKit on Vercel |
| `nextjs-neon-clerk-vercel` | [nextjs-neon-clerk-vercel.md](nextjs-neon-clerk-vercel.md) | Lean/stub | Generate from template | Next.js App Router + Clerk + Neon |
| `nextjs-neon-supabase-vercel` | [nextjs-neon-supabase-vercel.md](nextjs-neon-supabase-vercel.md) | Lean/stub | Generate from template | Next.js + Supabase Auth/DB |
| `react-router-neon-clerk-vercel` | [react-router-neon-clerk-vercel.md](react-router-neon-clerk-vercel.md) | Lean/stub | Generate from template | React Router 7 SSR + Clerk + Neon |
| `react-vite-clerk-vercel` | [react-vite-clerk-vercel.md](react-vite-clerk-vercel.md) | Lean/stub | Generate from template | Vite React SPA + Clerk + Vercel API |
| `react-vite-supabase-vercel` | [react-vite-supabase-vercel.md](react-vite-supabase-vercel.md) | Lean/stub | Generate from template | Vite React SPA + Supabase |
| `react-vite-hono-neon-vercel` | [react-vite-hono-neon-vercel.md](react-vite-hono-neon-vercel.md) | Lean/stub | Generate from template | Vite React SPA + Hono API + Neon |

### React quick pick

| You want | Profile |
|----------|---------|
| Full-stack React with SSR (Next-like) | `react-router-neon-clerk-vercel` |
| SPA + secure Vercel API routes | `react-vite-clerk-vercel` |
| SPA + Supabase RLS | `react-vite-supabase-vercel` |
| SPA + Hono typed API + Neon | `react-vite-hono-neon-vercel` |

## How to use

1. **Kickoff** — [README Step 4](../../README.md#step-4-plan-your-app-kickoff); stack-definition writes `docs/setup/_artifacts/STACK.md` with `scaffold.manifest` / `scaffold.snippets`.
2. **Install + scaffold** — [README Step 5](../../README.md#step-5-create-your-app-skeleton) (`pnpm buildproject`).
3. **Choose profile** — read the matching doc below (or let kickoff pick from the catalog).
4. **Bootstrap detail** — [README — Maintainer / advanced](../../README.md#maintainer--advanced) if you need `pnpm bootstrap` only.
5. **BUILD** — [README Step 6](../../README.md#step-6-build-your-features) · [AGENTS.md](../../../../AGENTS.md) steps 2–11 per P0.

## Custom profiles

When no catalog profile fits, **stack-definition** generates:

| Output | Path |
|--------|------|
| `STACK.md` | `docs/setup/_artifacts/STACK.md` |
| Stack rule | `.cursor/rules/stacks/<slug>.mdc` |
| Minimal scaffold | `docs/setup/_resources/stack/scaffolds/<slug>/` (from `_template/`) |
| Snippets stub | `docs/setup/_resources/stack/snippets/<slug>.md` |

Custom slugs live in the **consumer repo** only until promoted. Maintainers: `bash scripts/scaffold-init-profile.sh <slug>` to add a catalog pack.

## Promote custom → catalog

1. Run `scripts/scaffold-init-profile.sh <slug>` or flesh out scaffold `files/` manually.
2. Add profile doc under `profiles/<slug>.md`.
3. Optionally bundle `.cursor/rules/stacks/<slug>.mdc`.
4. List in the table above.
