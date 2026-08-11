# Accessibility testing

> **Who this is for:** Developers and QA checking keyboard and screen-reader usability.  
> **What:** Three-layer strategy — lint on save, automated axe scans in CI, manual pass before release.  
> **When:** Lint every save/PR; automated scan on PR; **manual pass is a release gate**, not optional polish.  
> **Why:** Automated tools catch ~30–40% of issues; manual testing catches focus traps and real screen-reader flows.

> **Reference profile:** `sveltekit-neon-kinde-do` (Playwright + axe, ESLint a11y rules). Adapt paths per [`docs/setup/_artifacts/STACK.md`](../setup/_artifacts/STACK.md).

**Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

| Layer | When | Command / tool |
|-------|------|----------------|
| **Lint** | Every save / PR | `pnpm lint` — `eslint-plugin-svelte` `svelte/a11y-*` rules on `*.svelte` |
| **Automated scan** | PR CI (build job) + locally | `pnpm test:a11y` — Playwright + `axe-playwright` on `tests/a11y/` |
| **Manual** | Before release | Keyboard-only, screen reader, 200% zoom — see **Performance & Accessibility** agent |

## Bootstrap

Copy from profile scaffold (`pnpm bootstrap` or `docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/`):

- `tests/a11y/home.a11y.spec.ts` — extend with one spec per **public** route
- `playwright.config.ts` — `PLAYWRIGHT_A11Y=1` uses `pnpm preview` in CI after `pnpm build`
- `eslint.config.js` — explicit a11y rule severities
- `src/routes/+layout.svelte` — skip link pattern
- Merge `axe-playwright` and `test:a11y` from `package.json.example`

## Adding a route

```ts
// tests/a11y/dashboard.a11y.spec.ts
import { test } from '@playwright/test';
import { checkA11y, injectAxe } from 'axe-playwright';

test('dashboard has no axe violations', async ({ page }) => {
  await page.goto('/dashboard');
  await injectAxe(page);
  await checkA11y(page);
});
```

Auth-gated pages: use Playwright `storageState` (see **Test Writer** agent).

## Limits

Axe catches roughly 30–40% of WCAG issues. It does not replace manual testing for focus order, screen reader announcements, or cognitive load.
