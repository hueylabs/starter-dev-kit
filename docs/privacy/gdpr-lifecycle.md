# Privacy & GDPR Lifecycle

> **Who this is for:** Engineering lead + implementers handling personal data (especially EU users).  
> **What:** End-to-end GDPR ops — DPAs, data inventory, export/deletion flows, cookies, privacy policy, quarterly review.  
> **When:** **Before launch** if you have EU users; before any new third-party integration; quarterly thereafter.  
> **Why:** Processors need signed DPAs; users have legal rights to export and delete — implement before you need them under deadline.

> **Reference profile:** Vendor table uses Kinde, Neon, DO, Upstash — customize from [`docs/setup/artifacts/STACK.md`](../setup/artifacts/STACK.md).

**Reading order for first launch:** §1 DPAs → §2 inventory → §3 deletion → §4 cookies → §5 policy.

---

## 1. DATA PROCESSING AGREEMENTS (DPAs)

A DPA must be in place with every third-party service that processes personal data on your behalf. Review and sign each one before using the service in production.

### Required DPAs — This Stack

| Service | Role | Data processed | DPA location | Status |
|---------|------|----------------|-------------|--------|
| **Kinde** | Authentication / Identity provider | Email, name, user IDs, session tokens | https://kinde.com/legal/dpa | ☐ Signed |
| **Neon (NeonDB)** | Database hosting | All user data stored in your DB | https://neon.tech/dpa | ☐ Signed |
| **Sentry** | Error monitoring | Stack traces, user IDs, request context | https://sentry.io/legal/dpa | ☐ Signed |
| **DigitalOcean** | Infrastructure / Hosting | Server logs, IP addresses | https://www.digitalocean.com/legal/data-processing-agreement | ☐ Signed |
| **Upstash** | Rate limiting / Redis | IP addresses, request metadata | https://upstash.com/static/trust/dpa.pdf | ☐ Signed |

### Optional DPAs — LLM features

Add before enabling `POST /api/v1/chat` or any LLM integration (see [example-llm-chat.md](../setup/artifacts/threat-models/example-llm-chat.md)):

| Service | Role | Data processed | DPA location | Status |
|---------|------|----------------|-------------|--------|
| **OpenAI** | LLM inference | User prompts, model responses | https://openai.com/policies/data-processing-addendum | ☐ Signed |
| **Anthropic** | LLM inference | User prompts, model responses | https://www.anthropic.com/legal/dpa | ☐ Signed |

### DPA Checklist — Before Signing

- [ ] Service processes data in EU/UK or has EU Standard Contractual Clauses (SCCs)?
- [ ] Data retention period specified and acceptable?
- [ ] Sub-processor list available and reviewed?
- [ ] Breach notification timeline ≤ 72 hours?
- [ ] Data deletion on contract termination confirmed?

### Notes on US-Based Services

Neon, Upstash, and Kinde are US-based. For EU users, confirm:
- SCCs are in place (check each provider's DPA)
- Transfer Impact Assessment (TIA) completed if required by your legal context
- Privacy Policy discloses the transfer

---

## 2. DATA INVENTORY (Record of Processing Activities)

Maintain this as required by GDPR Article 30.

| Data category | Source | Where stored | Retention | Legal basis | Deletable? |
|--------------|--------|-------------|-----------|-------------|------------|
| Email address | Registration | NeonDB `users` | Account lifetime + 30 days | Contract | ✅ Yes |
| Display name | Registration | NeonDB `users` | Account lifetime + 30 days | Contract | ✅ Yes |
| Kinde user ID | Auth | NeonDB `users` | Account lifetime + 30 days | Contract | ✅ Yes |
| Session tokens | Auth | Kinde (managed) | Per session / 24h max | Contract | ✅ Via Kinde |
| Error traces | App errors | Sentry | 90 days | Legitimate interest | ✅ Via Sentry |
| Server logs | All requests | DigitalOcean | 30 days | Legitimate interest | ✅ Auto-expire |
| IP addresses | Rate limiting | Upstash Redis | 1 hour (TTL) | Legitimate interest | ✅ Auto-expire |

### Optional rows — LLM features

| Data category | Source | Where stored | Retention | Legal basis | Deletable? |
|--------------|--------|-------------|-----------|-------------|------------|
| Chat message content | User input | OpenAI / Anthropic (processor) | Per provider policy; not in Neon unless you persist chats | Contract | ✅ Via provider + app if stored |
| Token usage counters | App | Upstash Redis | TTL per quota window | Legitimate interest | ✅ Auto-expire |

> **Add a row** for every new data type before shipping a feature that collects it.

---

## 2b. DATA EXPORT (Articles 15 & 20)

Users must be able to download all personal data you hold. Implement a `GET` handler (or settings action) that:

- Calls `requireAuth` and scopes every query to `user.id` from the verified Kinde session
- Applies `apiLimiter` per user (export can be abused for data harvesting)
- Returns JSON with `Content-Disposition: attachment`
- Redacts internal-only fields (service tokens, internal IDs not meaningful to the user)

Full pattern: [`.cursor/agents/data-privacy.md`](../../.cursor/agents/data-privacy.md) §1 (kept in sync).

---

## 3. USER DATA DELETION FLOW

### Right to Erasure (GDPR Article 17)

Every user must be able to request deletion of their account and all associated data. Implement this as a server action in a settings page.

#### Deletion checklist — what must be deleted

- [ ] User row in `users` table (cascade to all FK-linked tables)
- [ ] All user-generated content (identify every table with a `user_id` FK)
- [ ] Kinde account — Management API delete using the **Kinde user ID** (`user.id` from `getUser()` / `requireAuth`, not an internal DB surrogate unless they are the same)
- [ ] Sentry: scrub or pseudonymise any error events linked to the user ID
- [ ] Upstash: flush any Redis keys scoped to the user
- [ ] Any uploaded files in DigitalOcean Spaces scoped to the user

#### Implementation pattern

Use `kindeId` for Kinde Management API calls and your app `userId` for NeonDB rows (they may differ if you store a separate internal id).

```ts
// src/lib/server/services/privacy.ts
import { db } from '$lib/server/db';
import { env } from '$lib/server/env';
import { logger } from '$lib/server/logger';

export async function deleteUserAccount(appUserId: string, kindeId: string): Promise<void> {
  logger.info('Account deletion initiated', { appUserId });

  await db.transaction(async (tx) => {
    // 1. Delete all user data in dependency order (children before parents)
    await tx.delete(userContent).where(eq(userContent.userId, appUserId));
    await tx.delete(users).where(eq(users.id, appUserId));
  });

  // 2. Delete from Kinde (outside transaction — use Kinde user ID)
  await deleteKindeUser(kindeId);

  // 3. Delete uploaded files
  await deleteUserFiles(appUserId);

  logger.info('Account deletion complete', { appUserId });
}

async function deleteKindeUser(kindeId: string): Promise<void> {
  const response = await fetch(
    `${env.PUBLIC_KINDE_ISSUER_URL}/api/v1/user?id=${encodeURIComponent(kindeId)}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${await getKindeManagementToken()}` },
    }
  );
  if (!response.ok) {
    throw new Error(`Kinde user deletion failed: ${response.status}`);
  }
}
```

#### SvelteKit action (required controls)

Destructive actions need **same-origin validation**, **rate limiting**, **typed confirmation**, and **Zod** — not auth alone. Agent reference: [`.cursor/agents/data-privacy.md`](../../.cursor/agents/data-privacy.md) §2 (kept in sync with this section).

`assertSameOrigin` rejects cross-origin requests when the browser sends an `Origin` header; same-origin form posts may omit it (SvelteKit form CSRF still applies). For higher-risk actions, also require re-authentication or a typed phrase.

```ts
// src/routes/(app)/settings/delete-account/+page.server.ts
import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { requireAuth } from '$lib/server/auth';
import { apiLimiter } from '$lib/server/ratelimit';
import { assertSameOrigin } from '$lib/server/origin';
import { deleteUserAccount } from '$lib/server/services/privacy';

const deleteAccountSchema = z.object({
  confirmation: z.literal('DELETE MY ACCOUNT'),
});

export const actions = {
  deleteAccount: async ({ request, locals }) => {
    assertSameOrigin(request);

    const user = await requireAuth(locals);

    const { success, reset } = await apiLimiter.limit(`user:${user.id}`);
    if (!success) {
      return fail(429, {
        error: 'Too many requests. Please wait before trying again.',
        retryAfter: Math.ceil((reset - Date.now()) / 1000),
      });
    }

    const data = Object.fromEntries(await request.formData());
    const result = deleteAccountSchema.safeParse(data);
    if (!result.success) {
      return fail(400, { error: 'Please type DELETE MY ACCOUNT to confirm' });
    }

    await deleteUserAccount(user.id, user.id);
    redirect(302, '/goodbye');
  },
};
```

#### Retention exceptions

Some data may be retained beyond deletion for legal reasons (fraud prevention, legal hold). Document any such exceptions here with the legal basis and retention period.

---

## 4. COOKIE & CONSENT STRATEGY

### Current cookie inventory

| Cookie | Set by | Purpose | Type | Consent required? |
|--------|--------|---------|------|-------------------|
| _(verify names)_ | Kinde SDK | Authentication session | Strictly necessary | ❌ No |
| _(verify names)_ | Kinde SDK | OAuth state / CSRF | Strictly necessary | ❌ No |

> **Verify cookie names** in browser DevTools after sign-in — Kinde SDK names can change. Update this table and your Privacy Policy to match production.

### Rules

- **Strictly necessary cookies** (auth, CSRF) do not require consent under UK/EU law.
- **Analytics, marketing, or tracking cookies** require explicit opt-in consent before being set.
- If you add any analytics (PostHog, Plausible, Google Analytics): add a cookie banner, update this table, and update your Privacy Policy before deploying.

### Adding analytics — checklist

- [ ] Choose a privacy-respecting tool (Plausible or Fathom may reduce consent requirements — confirm with legal counsel for your jurisdictions)
- [ ] If using cookie-based analytics: implement consent banner before the script loads
- [ ] Add cookie to inventory table above
- [ ] Update Privacy Policy
- [ ] Add analytics provider DPA to Section 1

---

## 5. PRIVACY POLICY REQUIREMENTS

Your published Privacy Policy must cover:

- [ ] What data you collect and why (legal basis for each)
- [ ] Who you share it with (list sub-processors)
- [ ] How long you retain it
- [ ] User rights: access, rectification, erasure, portability, objection
- [ ] How to exercise rights (email / in-app)
- [ ] Data transfers outside the UK/EU (if applicable)
- [ ] Cookie usage
- [ ] Contact details for the data controller
- [ ] Right to lodge a complaint with the ICO (UK) or relevant SA (EU)

Review and update the Privacy Policy before:
- Collecting any new category of data
- Adding any new third-party service
- Any significant change to how existing data is used

---

## 6. QUARTERLY PRIVACY REVIEW

Run this checklist every quarter:

- [ ] Data inventory (Section 2) is up to date
- [ ] All DPAs in Section 1 are still current (providers sometimes update these)
- [ ] No new third-party services added without a DPA
- [ ] User deletion flow tested end-to-end
- [ ] Privacy Policy reflects current data practices
- [ ] Any new cookies added to inventory
- [ ] Sub-processor list reviewed on each provider's DPA
