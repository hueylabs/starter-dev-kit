# Operations

Ongoing ops after greenfield setup. **New project setup** lives in [setup/README.md](../setup/README.md).

---

## Procedures

| Doc | When to use |
|-----|-------------|
| [pr-security-gates.md](pr-security-gates.md) | Every PR and release — what CI automates vs manual checkboxes |
| [quarterly-rules-review.md](quarterly-rules-review.md) | Quarterly — review `.cursor/rules/`, agents, and security docs |
| [tabletop-exercise.md](tabletop-exercise.md) | Every 6 months — incident response drill |
| [accessibility-testing.md](accessibility-testing.md) | Before release — a11y test strategy (axe, Playwright) |
| [observability-retention.md](observability-retention.md) | Configure log/error retention and PII scrubbing |

---

## Runbooks (`runbooks/`)

Production incident and recovery playbooks. Fill in contacts and service-specific steps before launch.

| Runbook | Purpose |
|---------|---------|
| [incident-response.md](runbooks/incident-response.md) | Security incidents — severity, containment, GDPR 72h, post-mortem |
| [disaster-recovery.md](runbooks/disaster-recovery.md) | RTO/RPO, DB restore, platform rollback |

**Related:** [privacy/gdpr-lifecycle.md](../privacy/gdpr-lifecycle.md) · [release-checklist.mdc](../../.cursor/rules/release-checklist.mdc) · [pentest-reports/_template.md](../pentest-reports/_template.md)

---

## Sync from upstream

Kit maintainers and consumer repos: [setup/guides/starterkit-sync.md](../setup/guides/starterkit-sync.md) — pull governance, CI, and ops doc updates from starter-dev-kit.
