# Claude Code kickoff

**Who:** Developers using [Claude Code](https://code.claude.com/).  
**What:** Install this plugin, interview in-repo, write artifacts to a project folder, then scaffold from GitHub.  
**When:** Greenfield — you do **not** need a local kit clone before kickoff.  
**Why:** Idea → `build_ready` → skeleton in one IDE.

---

## Install

From a clone of [hueylabs/starter-dev-kit](https://github.com/hueylabs/starter-dev-kit):

```bash
claude --plugin-dir /path/to/starter-dev-kit/docs/setup/code/claude-code
```

Confirm with `/help` → `/starter-dev-kickoff:kickoff`.

---

## Run kickoff

```text
/starter-dev-kickoff:kickoff ~/Projects/my-app
```

`$ARGUMENTS` = **project root** (created if missing). Resume via `docs/setup/_artifacts/kickoff-manifest.yaml` under that root.

Pipeline: brief → stack → rate limits → threat models → MVE → BUILD plan.

---

## Scaffold

```text
/starter-dev-kickoff:start-project
```

Fetches the kit at `KIT_VERSION` and runs scaffold into the project root. Early scaffold is allowed after STACK + brief `draft`|`active`; finish `build_ready` before protected features.

---

## Skills

| Skill | Purpose |
|-------|---------|
| `/starter-dev-kickoff:kickoff` | Full pipeline |
| `/starter-dev-kickoff:project-brief` | Brief only |
| `/starter-dev-kickoff:stack-definition` | `STACK.md` |
| `/starter-dev-kickoff:rate-limit-config` | `rate-limits.yaml` |
| `/starter-dev-kickoff:threat-modeller` | Per-P0 threat models |
| `/starter-dev-kickoff:guardrail-validator` | Manifest / MVE |
| `/starter-dev-kickoff:start-project` | GitHub fetch + scaffold |

`references/` is synced — do not hand-edit; `pnpm sync:kickoff-distributions`.

Other IDEs: [../README.md](../README.md) · Setup hub: [../../README.md](../../README.md)
