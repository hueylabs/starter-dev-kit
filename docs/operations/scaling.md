# Scaling playbook

> **Who this is for:** Engineers planning capacity and growth; invoke the **Scaling Architect** agent for reviews.  
> **What:** Stage-by-stage checklist (1 → 1M+ users), load-test guidance, and incident steps when traffic spikes.  
> **When:** Fill the worksheet **before first launch**; revisit at each stage transition or major traffic event.  
> **Why:** A second app instance cannot share in-memory state — planning early avoids outages when you scale horizontally.

Growth-stage guide for scaling from **1 to 1,000,000+** users. Stack-agnostic rules: [`.cursor/rules/scaling.mdc`](../../.cursor/rules/scaling.mdc). Vendor specifics: `docs/setup/_artifacts/STACK.md` profile doc § Scaling.

**Agent:** **Scaling Architect** · **Related:** [incident-response.md](runbooks/incident-response.md) · [release-checklist.mdc](../../.cursor/rules/release-checklist.mdc) §4

---

## Current stage worksheet

Fill before launch and update at each stage transition.

| Field | Value |
|-------|--------|
| Current stage | 1 / 2 / 3 |
| Target users (12 mo) | |
| Peak RPS (measured or estimated) | |
| App instances (min / max) | |
| DB pool size × instances | |
| DB max connections (provider limit) | |
| Cache store | Upstash Redis / other |
| Queue | QStash / pg-boss / none |
| Last load test date | |
| p95 latency target (brief NFR) | |
| p95 latency (last test) | |

---

## Stage 1 — 1 to ~1,000 users

### Design goals

Single instance is fine; architecture must not block horizontal scale later.

### Mandatory

- [ ] Stateless app tier — no in-memory rate limits, sessions, or shared cache (G-SCALE-001)
- [ ] Pooled `DATABASE_URL` (or pooler URL) in all deployed envs (G-SCALE-002)
- [ ] Upstash (or equivalent) for rate limits — G-RL-001
- [ ] Pagination on all list endpoints
- [ ] Sentry + basic saturation alerts (CPU, error rate)
- [ ] Health check endpoint (`/health`)

### Defer

- Read replicas, multi-region, aggressive Redis caching, autoscaling

### Trigger to move to Stage 2

Any of:

- Sustained CPU > 70% on single instance
- p95 latency exceeds brief NFR for 24h
- Approaching connection pool limit at current instance count
- Planned marketing launch expected to 10× traffic

---

## Stage 2 — ~1,000 to ~100,000 users

### Actions

1. **Horizontal scale** — increase instance count; enable autoscaling or document manual scale triggers.
2. **CDN** — static assets and uploads off app origin (Spaces+CDN, Vercel Edge, or equivalent).
3. **App cache** — Redis for hot reads; document keys and invalidation.
4. **Job queue** — email, webhooks, exports off request path (**Background Jobs** agent).
5. **Load test** on staging before traffic step-up (G-SCALE-003).
6. **Review connection budget** — `pool_size × max_instances < db_max_connections × 0.8`.

### Trigger to move to Stage 3

Any of:

- Read-heavy workload saturating primary DB CPU
- p95 on read paths > 2× write paths despite query optimisation
- Single-region latency unacceptable for target geography
- Sustained queue depth with workers at capacity

---

## Stage 3 — ~100,000 to 1,000,000+ users

### Actions

1. **Read replicas** — route analytics, listings, search to replica; writes to primary only.
2. **Cache-first** hot paths — with explicit invalidation and stampede protection.
3. **Partitioning / archival** — for tables > tens of millions of rows (plan with **DB Architect**).
4. **Multi-region CDN** — edge caching for static and cacheable API responses where safe.
5. **Quarterly capacity review** — pool budget, instance limits, cost vs NFR.
6. **Load test at stage transition** — document in capacity worksheet.

### Ongoing

- **DB Query Optimiser** on slow query alerts
- **Scaling Architect** for major architecture changes
- Game days for scaling incidents (see [tabletop-exercise.md](tabletop-exercise.md))

---

## Load testing procedure

### Prerequisites

- Staging deployed with production-equivalent security posture ([`staging-parity.mdc`](../../.cursor/rules/staging-parity.mdc))
- Brief NFR targets documented (p95 latency, max error rate)
- Optional: Neon branch for isolated load test data

### k6 smoke test (bundled in reference scaffold)

The reference SvelteKit scaffold ships `scripts/load/smoke.js`. After bootstrap, run from your app folder:

```bash
# Install k6: https://k6.io/docs/get-started/installation/
k6 run scripts/load/smoke.js
# Or override URL:
BASE_URL=https://staging.yourapp.com k6 run scripts/load/smoke.js
```

Source: [`docs/setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/scripts/load/smoke.js`](../setup/_resources/stack/scaffolds/sveltekit-neon-kinde-do/files/scripts/load/smoke.js)

<details>
<summary>Inline example (if not using bundled scaffold)</summary>

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 50 },   // ramp
    { duration: '5m', target: 50 },   // sustain
    { duration: '2m', target: 0 },    // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // ms — match brief NFR
    http_req_failed: ['rate<0.001'],
  },
};

export default function () {
  const res = http.get('https://staging.yourapp.com/health');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
```

</details>

```bash
# Install k6: https://k6.io/docs/get-started/installation/
k6 run scripts/load/smoke.js
```

### Record results

Add to capacity worksheet: date, git SHA, stage, peak VUs/RPS, p50/p95/p99, error rate, bottlenecks, follow-up tickets.

---

## Scaling incident

If latency or errors spike under load:

1. **Contain** — enable rate limits, scale instances up, disable non-critical features if needed.
2. **Diagnose** — check pool exhaustion, cache, queue depth, DB CPU (see `scaling.mdc` §8).
3. **Recover** — scale out, fix hot query, increase pooler capacity.
4. **Post-incident** — follow [incident-response.md](runbooks/incident-response.md); update capacity worksheet.

---

## Profile-specific checklists

| Profile | See |
|---------|-----|
| `sveltekit-neon-kinde-do` | [profiles/sveltekit-neon-kinde-do.md](../setup/_resources/stack/profiles/sveltekit-neon-kinde-do.md) § Scaling |
| Vercel + Neon profiles | Pooler URL, Fluid Compute, function concurrency |
| Supabase profiles | Supavisor pooler, connection modes |
| `governance-only` | `scaling.mdc` only until app stack chosen |
