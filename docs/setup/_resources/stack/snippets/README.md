# Profile snippets

> **What:** Copy-paste security patterns for your stack — auth helpers, env validation, rate limits, HTTP headers, LLM guards.  
> **Why:** Agents and [`_snippets.mdc`](../../../../.cursor/rules/_snippets.mdc) use these instead of inventing code from memory.  
> **When:** During BUILD (Route Scaffolder, auth specialist per `STACK.md`, etc.) — you rarely open this folder manually.

**Auth agent routing:** Kinde → **Kinde Auth Specialist** · Clerk profiles → **Clerk Auth Specialist** · Supabase profiles → **Supabase Auth Specialist**.

The active file is set in `docs/setup/_artifacts/STACK.md`:

```yaml
scaffold:
  snippets: docs/setup/_resources/stack/snippets/<profile>.md
```

Agents resolve snippets from the **active profile** — not from a single hardcoded framework file.

---

## Example

Read [`sveltekit-neon-kinde-do.md`](sveltekit-neon-kinde-do.md) for the default profile — `requireAuth`, `assertSameOrigin`, rate limiter setup, env Zod schema.

---

## Catalog

| Profile | Snippets file |
|---------|---------------|
| Catalog profiles | Pre-built `snippets/<profile>.md` in this repo |
| Custom profile | Generated at kickoff by **stack-definition** into your consumer repo |

See [`../profiles/README.md`](../profiles/README.md) for profile selection during kickoff.
