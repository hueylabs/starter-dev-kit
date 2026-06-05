# Observability and log retention

**Ops index:** [operations/README.md](README.md) · **New project:** [setup/README.md](../setup/README.md).

Operational expectations for apps built from this template. Adjust per product and jurisdiction.

## Correlation

- Every request gets **`event.locals.requestId`** (UUID) in `hooks.server.ts`.
- Logs use **`requestLogger(event)`** so `requestId` appears on each line.
- Responses include **`X-Request-Id`** — ask users to paste this header when reporting issues.
- Sentry: tag **`request_id`** and `release` from **`APP_RELEASE`** (git SHA in CI). User context is **`{ id }` only** — never email.

## Retention (targets)

| Data | Suggested retention | Owner action |
|------|---------------------|--------------|
| Structured app logs (Pino) | 90 days | Configure log drain TTL on DO / Axiom / Datadog |
| Sentry error events | 90 days (project setting) | Enable scrubbing; review `beforeSend` / GDPR deletion |
| Auth / security warn logs | Same as app logs | Used for incident review — no raw PII |
| Uptime / health checks | 30–90 days per vendor | External monitor on `/health` |

## PII policy (logging)

- IPs: **`hashIp`** only in logs and rate-limit keys.
- Emails: **`hashEmail`** for limiter keys; log **`emailHash`** if needed — never raw email.
- Errors: **`serializeError`** in production (no stack in logs; stack in Sentry when DSN set).
- Sentry: **`sendDefaultPii: false`** + `scrubSentryEvent` / `beforeBreadcrumb`.

## Release checklist

See [`.cursor/rules/release-checklist.mdc`](../../.cursor/rules/release-checklist.mdc) — Monitoring section for Sentry and auth logging gates.
