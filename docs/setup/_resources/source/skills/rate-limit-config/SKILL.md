---
name: rate-limit-config
description: Write docs/setup/_artifacts/rate-limits.yaml from STACK and P0 public endpoints. Enforces G-RL-001 and G-RL-002.
---

# Rate Limit Config skill

## Output

`docs/setup/_artifacts/rate-limits.yaml` from [`rate-limits.yaml.example`](../../../stack/rate-limits.yaml.example).

## Process

1. Read `docs/setup/_artifacts/STACK.md` `rateLimit.store`
2. Start from `tier-defaults.md`
3. For each P0: identify public state-changing endpoints
4. Map features → tiers in `features:` block
5. Confirm 429 + Retry-After (never 401/403 for limits)

## Security Challenge Protocol

Flag: no limits on public mutations, unbounded tiers, IP-only keys where user-scoped abuse matters, in-memory store for production multi-instance.

Hard-stop per `guardrails.md` unless explicit acceptance.
