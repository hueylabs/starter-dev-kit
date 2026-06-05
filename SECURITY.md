# Security Policy

## Maintenance

This is a **template / standards repository**, not a continuously maintained product.

- There is **no active maintenance schedule** — updates are published **as and when** the maintainer has them.
- The latest release on `main` is the only supported version.
- Consumers should fork or copy what they need and own security in their own projects.

## Supported Versions

| Version | Supported |
|---------|-----------|
| Latest on `main` | ✅ Yes |
| Older commits / tags | ❌ No — copy or upgrade to latest |

## Reporting a Vulnerability

**Use [GitHub Security Advisories](https://github.com/hueylabs/starter-dev-kit/security/advisories/new) only.**

Do **not** report security issues via:

- Public GitHub issues
- Pull request comments
- Email, social media, or other channels

On the repository **Security** tab, choose **Report a vulnerability** to open a private advisory.

### What to include

- Description of the vulnerability and its potential impact
- Steps to reproduce or proof-of-concept
- Affected files, rules, templates, or workflow paths
- Any suggested mitigations (optional)

### What to expect

Because this project is not actively maintained:

- There is **no guaranteed response time**.
- Fixes are addressed **when the maintainer is available**, not on a fixed SLA.
- Critical issues in **your deployed app** should be mitigated in **your fork** — do not wait on this repo for production patches.
- Credit in release notes is offered if you opt in and a fix is published.

Please practice **coordinated disclosure**: allow reasonable time for a fix (where one is planned) before publishing exploit details publicly.

## Security Update Process

When security fixes are published, they appear as commits or releases on `main`. Watch **Releases** or **Security advisories** on this repository if you depend on upstream updates.

For apps built from this template, run your own supply-chain and secret-scanning checks (see `README.md` — Gitleaks, OSV, Socket, etc.) in **your** repository.
