---
name: rate-limit-config
description: Write docs/setup/_artifacts/rate-limits.yaml from STACK and P0 public endpoints under the project root.
---

# Rate Limit Config (plugin)

## Output

`docs/setup/_artifacts/rate-limits.yaml` from `references/templates/rate-limits.yaml.example`.

## Process

1. Read project `docs/setup/_artifacts/STACK.md` `rateLimit.store`
2. Start from `tier-defaults.md` / `references/companions/rate-limit-config.tier-defaults.md`
3. For each P0: identify public state-changing endpoints
4. Map features → tiers in `features:` block
5. Confirm 429 + Retry-After (never 401/403 for limits)

## Security Challenge Protocol

Flag: no limits on public mutations, unbounded tiers, IP-only keys where user-scoped abuse matters, in-memory store for production multi-instance. See `references/guardrails.md`.
