# API: [Resource]

> **Who this is for:** Developers documenting a public or partner API route.  
> **What:** Per-endpoint doc template — auth mode, controls, request/response shapes, handler sketch.  
> **When:** Copy for **each new `/api/v1/*` route before merge or release** ([release-checklist.mdc](../../.cursor/rules/release-checklist.mdc) §9).  
> **Why:** Onboarding, security review, and release gates need a human-readable contract beyond code.

> **Reference profile:** `sveltekit-neon-kinde-do` (`+server.ts`, `requireApiAuth`, cookie session). Adapt handler paths per [`docs/setup/_artifacts/STACK.md`](../setup/_artifacts/STACK.md).

**New project setup:** [docs/setup/README.md](../setup/README.md).

Base path: `/api/v1/[resource]`

> Response envelope: `{ data }` success, `{ error: { code, message, fields? } }` failure — see [`api-envelope.mdc`](../../.cursor/rules/api-envelope.mdc).

## Authentication modes

Document **one** primary mode per endpoint. Do not list “Bearer” unless you have implemented server-side JWT validation.

| Mode | Use when | CSRF / Origin | Scaffold status |
|------|----------|---------------|-----------------|
| **Cookie session** | Browser same-origin clients (default) | Call `assertSameOrigin(request)` on `POST`/`PUT`/`PATCH`/`DELETE`; SvelteKit form CSRF applies to actions | ✅ `requireApiAuth` + `assertSameOrigin` in scaffold |
| **Bearer token** | Mobile apps, server-to-server, non-browser clients | CSRF N/A — validate JWT/signature server-side; never trust client-supplied user IDs | ⚠️ Scaffold returns `501` until you implement validation in `requireApiAuth` |
| **None (public)** | Truly public read-only data | Rate limit by IP (`publicLimiter`) | Document justification |

## Required controls (all mutating endpoints)

- [ ] `requireApiAuth` or explicit public + rate limit
- [ ] Zod `safeParse` on body, query, and route params
- [ ] `assertSameOrigin` when using cookie auth (see scaffold `src/lib/server/origin.ts` — rejects wrong `Origin`; absent `Origin` is allowed for same-origin form posts)
- [ ] `apiLimiter` (or stricter limiter for auth/upload)
- [ ] Ownership check on resource IDs (no IDOR)
- [ ] Generic error messages to client; details in structured logs only

## Endpoints

### `GET /api/v1/[resource]`

**Auth**: Required (cookie) | Optional (public + IP rate limit)

**Rate limit**: `apiLimiter` per user, or `publicLimiter` per IP

**Response 200**

```json
{ "data": [] }
```

**Errors**

| Status | Code | When |
|--------|------|------|
| 401 | UNAUTHORIZED | Missing/invalid auth |
| 403 | FORBIDDEN | Valid auth but no access to resource |
| 429 | RATE_LIMITED | Rate limit exceeded (`Retry-After` header) |

### `POST /api/v1/[resource]`

**Auth**: Required (cookie) — document Bearer only if implemented

**Body** (Zod schema: `src/lib/schemas/[domain].ts`)

```ts
// Handler sketch — see scaffold src/routes/api/v1/chat/+server.ts
export const POST = async ({ request, locals }) => {
  assertSameOrigin(request);
  const user = await requireApiAuth(request, locals);
  const { success, reset } = await apiLimiter.limit(`user:${user.id}`);
  if (!success) {
    return json(
      { error: { code: 'RATE_LIMITED', message: 'Too many requests' } },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((reset - Date.now()) / 1000)) } }
    );
  }
  const body = await request.json();
  const result = createResourceSchema.safeParse(body);
  if (!result.success) {
    return json(
      { error: { code: 'VALIDATION_ERROR', message: 'Invalid input', fields: result.error.flatten().fieldErrors } },
      { status: 400 }
    );
  }
  // call service — verify ownership
  return json({ data: item }, { status: 201 });
};
```

**Response 201**

```json
{ "data": { "id": "..." } }
```

**Errors**

| Status | Code | When |
|--------|------|------|
| 400 | VALIDATION_ERROR | Zod failure |
| 401 | UNAUTHORIZED | Missing/invalid auth |
| 403 | FORBIDDEN | Ownership / permission denied |
| 429 | RATE_LIMITED | Rate limit exceeded |
