# Stack profile questions

| Block | Question focus | Writes to |
|-------|----------------|-----------|
| Framework | SSR vs API-only; language | `framework`, `paths` |
| Auth | Provider; session model; OAuth | `auth`, `agents.auth` |
| Database | SQL/NoSQL; multi-tenant; RLS need | `database`, `agents.conditional` |
| Hosting | Platform; header config entry | `hosting`, `paths.serverEntry` |
| Rate limits | Redis/KV/in-memory (dev only) | `rateLimit.store`, `rateLimit.config` |
| Package manager | pnpm/npm/yarn | `packageManager` |
| Observability | Sentry/etc. | `observability` |

After answers: match to [`docs/setup/_resources/stack/profiles/`](../../../stack/profiles/README.md) if possible; confirm `profile` slug (kebab-case) and whether bundled `.mdc` exists or custom `.mdc` is needed from `_profile-template.mdc`.
