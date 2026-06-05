# Accessibility testing

**Who this is for:** Developers and QA checking that the app works for keyboard and screen-reader users. **Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

Accessibility (WCAG 2.1 AA) is checked in three layers:

| Layer | When | Command / tool |
|-------|------|----------------|
| **Lint** | Every save / PR | `pnpm lint` — `eslint-plugin-svelte` `svelte/a11y-*` rules on `*.svelte` |
| **Automated scan** | PR CI (build job) + locally | `pnpm test:a11y` — Playwright + `axe-playwright` on `tests/a11y/` |
| **Manual** | Before release | Keyboard-only, screen reader, 200% zoom — see **Performance & Accessibility** agent |

## Bootstrap

Copy from profile scaffold (`pnpm bootstrap` or `docs/setup/stack/scaffolds/sveltekit-neon-kinde-do/files/`):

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
