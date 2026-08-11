# Documentation

Hub for all kit documentation. **New project?** Start at [STARTHERE.md](../STARTHERE.md) → [setup/README.md](setup/README.md).

---

## Project lifecycle

Where you are in the journey — and what to read next:

| Phase | When | Start here |
|-------|------|------------|
| **Kickoff** | Before any app code (or light kickoff before scaffold) | [setup/README.md](setup/README.md) Steps 1–4 · [weekend-path.md](setup/guides/weekend-path.md) · [STARTER-KIT-COMMANDS.md](../STARTER-KIT-COMMANDS.md) |
| **Scaffold** | STACK + brief draft\|active | [setup/README.md](setup/README.md) Step 5 · [faq.md](setup/faq.md) |
| **BUILD** | Kickoff `build_ready`; implementing P0 features | [AGENTS.md](../AGENTS.md) (minimum or full path) |
| **Pre-release** | Staging deployed; first public launch approaching | [operations/README.md](operations/README.md) · [audits/_template.md](audits/_template.md) |
| **Production ops** | App is live | [operations/runbooks/](operations/runbooks/) · [operations/scaling.md](operations/scaling.md) |

---

## Quick links

| I need to… | Go to |
|------------|--------|
| Start a new app | [STARTHERE.md](../STARTHERE.md) → [setup/README.md](setup/README.md) |
| Weekend / vibe path (default full scaffold) | [setup/guides/weekend-path.md](setup/guides/weekend-path.md) |
| FAQ / troubleshooting | [setup/faq.md](setup/faq.md) |
| Terminal commands | [STARTER-KIT-COMMANDS.md](../STARTER-KIT-COMMANDS.md) |
| Understand Cursor rules | [README — Cursor Rules](../README.md#cursor-rules--quick-reference) · [`.cursor/rules/README.md`](../.cursor/rules/README.md) |
| Run kickoff (Claude) | [setup/kickoff/skills/README.md](setup/kickoff/skills/README.md) |
| Run kickoff (Cursor) | [setup/kickoff/prompts/cursor-kickoff.md](setup/kickoff/prompts/cursor-kickoff.md) |
| Full setup checklist | [setup/guides/project-kickoff.md](setup/guides/project-kickoff.md) |
| Choose a stack profile | [setup/stack/profiles/README.md](setup/stack/profiles/README.md) |
| Bootstrap app skeleton | [setup/stack/scaffolds/README.md](setup/stack/scaffolds/README.md) |
| Pre-BUILD workflow | [AGENTS.md](../AGENTS.md) |
| Pre-release tri-audit | [audits/_template.md](audits/_template.md) |
| Pre-release pentest only | [pentest-reports/_template.md](pentest-reports/_template.md) |
| GDPR / privacy ops | [privacy/gdpr-lifecycle.md](privacy/gdpr-lifecycle.md) |
| PR / release gates | [operations/pr-security-gates.md](operations/pr-security-gates.md) |
| Security incident | [operations/runbooks/incident-response.md](operations/runbooks/incident-response.md) |
| Disaster recovery | [operations/runbooks/disaster-recovery.md](operations/runbooks/disaster-recovery.md) |

---

## Folder map

```
docs/
├── README.md                 ← you are here
├── setup/                    ← Greenfield: install kit, kickoff, BUILD gate
│   ├── kickoff/              ← Guardrails, skills, Cursor prompt
│   ├── stack/                ← STACK.md.example, profiles, scaffolds, snippets
│   ├── artifacts/            ← Generated: brief, STACK, manifest, threat models, plans
│   └── guides/               ← Setup checklists (GitHub, vendors, preflight, sync)
├── operations/               ← Ongoing ops (see operations/README.md)
├── audits/                   ← Pre-launch tri-audit reports (template + pre-launch-YYYY-MM-DD.md)
├── decisions/                ← ADRs — link from brief D-xxx rows
├── pentest-reports/          ← Pre-release pentest report template
├── privacy/                  ← GDPR lifecycle
└── api/                      ← API endpoint documentation template
```

---

## By area

### Setup (`setup/`)

Install governance kit → kickoff → bootstrap (`pnpm bootstrap`) → BUILD per [AGENTS.md](../AGENTS.md).

| Artifact | Path |
|----------|------|
| **Index** | [setup/artifacts/README.md](setup/artifacts/README.md) |
| Project brief | `setup/artifacts/project-brief/project-brief.md` |
| Stack profile | `setup/artifacts/STACK.md` |
| Kickoff manifest | `setup/artifacts/kickoff-manifest.yaml` |
| Rate limits | `setup/artifacts/rate-limits.yaml` |
| Threat models | `setup/artifacts/threat-models/<slug>.md` |
| BUILD plan | `setup/artifacts/plans/<project-slug>-build-plan.md` |

**Templates:** [project-brief/_template.md](setup/artifacts/project-brief/_template.md) · [threat-models/_template.md](setup/artifacts/threat-models/_template.md) · [STACK.md.example](setup/stack/STACK.md.example)

**Examples:** [example-team-tasks.md](setup/artifacts/project-brief/example-team-tasks.md) · [example-user-profile.md](setup/artifacts/threat-models/example-user-profile.md) · [example-llm-chat.md](setup/artifacts/threat-models/example-llm-chat.md)

### Operations (`operations/`)

| Doc | When to use |
|-----|-------------|
| [operations/README.md](operations/README.md) | Index — start here for ongoing ops |
| [pr-security-gates.md](operations/pr-security-gates.md) | Every PR review; tech lead before release |
| [scaling.md](operations/scaling.md) | Before launch; at each growth stage |
| [accessibility-testing.md](operations/accessibility-testing.md) | PR CI + manual pass before release |
| [observability-retention.md](operations/observability-retention.md) | Before first production deploy |
| [quarterly-rules-review.md](operations/quarterly-rules-review.md) | Every quarter (engineering lead) |
| [tabletop-exercise.md](operations/tabletop-exercise.md) | Every 6 months — incident drill |
| [runbooks/incident-response.md](operations/runbooks/incident-response.md) | Active security incident |
| [runbooks/disaster-recovery.md](operations/runbooks/disaster-recovery.md) | Catastrophic outage / data loss |

### Architecture decisions (`decisions/`)

[decisions/README.md](decisions/README.md) — file ADRs as `NNN-short-title.md`; link from brief **Decisions registry** (`D-xxx`).

### Security & compliance

| Doc | Purpose |
|-----|---------|
| [audits/_template.md](audits/_template.md) | Pre-launch tri-audit — RED-TEAM + LAWYER + COMPETITOR (default first launch) |
| [pentest-reports/_template.md](pentest-reports/_template.md) | Pre-release pentest report (Penetration Tester agent; security-only) |
| [privacy/gdpr-lifecycle.md](privacy/gdpr-lifecycle.md) | DPA checklist, data inventory, deletion flow, consent |
| [operations/runbooks/incident-response.md](operations/runbooks/incident-response.md) | Security incident playbook |
| [operations/runbooks/disaster-recovery.md](operations/runbooks/disaster-recovery.md) | RTO/RPO, restore, rollback |

### API (`api/`)

[api/_template.md](api/_template.md) — per-endpoint documentation template.

---

## Related (repo root)

| Doc | Purpose |
|-----|---------|
| [README.md](../README.md) | Kit overview, rules catalog, supply chain |
| [AGENTS.md](../AGENTS.md) | 38 agents, security-first feature workflow, slash commands |
| [SECURITY.md](../SECURITY.md) | Responsible disclosure |
| [CHANGELOG.md](../CHANGELOG.md) | Template release history |
