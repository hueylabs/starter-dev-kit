# Documentation

Hub for all kit documentation. **New project?** Start at [setup/README.md](setup/README.md).

---

## Quick links

| I need to… | Go to |
|------------|--------|
| Start a new app | [setup/README.md](setup/README.md) |
| Run kickoff (Claude) | [setup/kickoff/skills/README.md](setup/kickoff/skills/README.md) |
| Run kickoff (Cursor) | [setup/kickoff/prompts/cursor-kickoff.md](setup/kickoff/prompts/cursor-kickoff.md) |
| Full setup checklist | [setup/guides/project-kickoff.md](setup/guides/project-kickoff.md) |
| Choose a stack profile | [setup/stack/profiles/README.md](setup/stack/profiles/README.md) |
| Bootstrap app skeleton | [setup/stack/scaffolds/README.md](setup/stack/scaffolds/README.md) |
| Pre-BUILD workflow | [AGENTS.md](../AGENTS.md) |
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
| Project brief | `setup/artifacts/project-brief/project-brief.md` |
| Stack profile | `setup/artifacts/STACK.md` |
| Kickoff manifest | `setup/artifacts/kickoff-manifest.yaml` |
| Rate limits | `setup/artifacts/rate-limits.yaml` |
| Threat models | `setup/artifacts/threat-models/<slug>.md` |
| BUILD plan | `setup/artifacts/plans/<project-slug>-build-plan.md` |

**Templates:** [project-brief/_template.md](setup/artifacts/project-brief/_template.md) · [threat-models/_template.md](setup/artifacts/threat-models/_template.md) · [STACK.md.example](setup/stack/STACK.md.example)

**Examples:** [example-team-tasks.md](setup/artifacts/project-brief/example-team-tasks.md) · [example-user-profile.md](setup/artifacts/threat-models/example-user-profile.md) · [example-llm-chat.md](setup/artifacts/threat-models/example-llm-chat.md)

### Operations (`operations/`)

[operations/README.md](operations/README.md) — PR gates, quarterly review, tabletop, a11y testing, observability retention, incident/DR runbooks.

### Architecture decisions (`decisions/`)

[decisions/README.md](decisions/README.md) — file ADRs as `NNN-short-title.md`; link from brief **Decisions registry** (`D-xxx`).

### Security & compliance

| Doc | Purpose |
|-----|---------|
| [pentest-reports/_template.md](pentest-reports/_template.md) | Pre-release pentest report (Penetration Tester agent) |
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
| [AGENTS.md](../AGENTS.md) | 30 agents, security-first feature workflow |
| [SECURITY.md](../SECURITY.md) | Responsible disclosure |
| [CHANGELOG.md](../CHANGELOG.md) | Template release history |
