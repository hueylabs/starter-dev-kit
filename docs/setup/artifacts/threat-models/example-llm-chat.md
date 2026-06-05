# Threat Model: LLM chat API (example)

> **Example only** — controls below are scaffold *targets*, not proof of implementation. Verify each `[ ]` item in code before marking done in your feature’s threat model.

> **Status**: Accepted (example)  
> **Author**: Security scaffold  
> **Date**: 2026-05-19

## System description

Authenticated users send chat messages to `POST /api/v1/chat`. The server validates input, checks quotas, scans prompts, calls OpenAI or Anthropic (allowlisted models), optionally streams tokens via SSE, scans output, and records token usage.

## Actors

- **Anonymous**: untrusted — no API access
- **Authenticated user**: trusted for own quota only
- **Admin**: may toggle `LLM_KILL_SWITCH` (ops)
- **LLM provider**: external trusted processor of prompt content

## Assets at risk

- User message content — Confidential
- Model responses — Confidential
- Provider API keys — Secret
- Daily token quota / billing — Business-critical

## Trust boundaries crossed

- Browser → SvelteKit (`/api/v1/chat`, session cookie)
- SvelteKit → Upstash Redis (usage counters)
- SvelteKit → OpenAI / Anthropic APIs
- Optional: SvelteKit → LLM Guard sidecar

## STRIDE analysis

| Threat | Category | Mitigation | Residual risk |
|--------|----------|------------|---------------|
| Prompt injection overrides system instructions | Elevation of privilege | `scanPrompt`, system prompt design, LLM Guard sidecar | Medium — advanced jailbreaks need Giskard evals |
| User exfiltrates secrets via model | Information disclosure | No secrets in prompts; output scan; model allowlist | Low with discipline |
| One user exhausts org API budget | Denial of service | Per-user daily `LLM_DAILY_TOKEN_CAP`, provider org budget alerts, `max_tokens` | Medium if cap set too high |
| Stolen session used for LLM spam | Spoofing | Kinde session, `apiLimiter`, quotas | Low |
| User reads another user's chat history | Information disclosure | Scope DB rows by `userId`; no IDOR on thread IDs | Low if enforced in services |
| Malicious SSE client never disconnects | Denial of service | `request.signal` abort, server timeouts | Medium without global timeout |
| Provider outage or key leak | Tampering / disclosure | Keys in `$env/static/private`, generic errors to client | Low |

## Required security controls

- [ ] `requireApiAuth` + `assertSameOrigin` + global `apiLimiter` on `/api/v1/chat`
- [ ] Allowlisted models only; keys server-side only; user-only message schema
- [ ] `reserveQuota` + `reconcileQuota` (atomic INCRBY reservation)
- [ ] `scanPrompt` / `scanResponse` (basic + LLM Guard when deployed); stream buffers until output scan
- [ ] `stream: true` uses SSE; abort on client disconnect
- [ ] Generic client errors; token counts in logs only
- [ ] GDPR: OpenAI/Anthropic DPAs and data inventory rows in [`gdpr-lifecycle.md`](../../../privacy/gdpr-lifecycle.md)
- [ ] Threat model updated when adding RAG, tools, or new providers

## Accepted risks

| Risk | Justification | Review date |
|------|---------------|-------------|
| Basic regex guard misses novel injections | LLM Guard sidecar + Giskard CI planned | 2026-08-19 |

## Open questions

- Which default model for MVP (cost vs quality)?
- Will chats be persisted in Neon? (add retention + GDPR rows if yes)
