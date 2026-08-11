# Socket Firewall (install-time)

**Who this is for:** Developers who install third-party code packages. If you do not use Terminal, ask your developer to install **`sfw`**—you do not need to run this yourself.

**New project context:** [docs/setup/README.md](../../README.md).

[Socket Firewall Free](https://docs.socket.dev/docs/socket-firewall-free) (`sfw`) is a free tool that blocks **known malicious packages** when your developer runs install commands. It costs **$0** and needs **no API key**.

## Local development

### One-time install

```bash
npm install -g sfw
```

### Adding a package (required pattern)

1. Run the **Dependency Reviewer** agent (or manual review).
2. Install through the firewall:

```bash
sfw pnpm add <package>
# or for install from lockfile:
sfw pnpm install
```

### Optional: always use `sfw` (shell)

```bash
# ~/.zshrc or ~/.bashrc
pnpm() { command sfw pnpm "$@"; }
```

Restart the shell. Then plain `pnpm install` is protected.

## CI

Workflows use [`socketdev/action`](https://github.com/SocketDev/action) with `mode: firewall`, then `sfw pnpm install --frozen-lockfile`.

## Free-tier limits (know these)

| Behaviour | Socket Firewall Free |
|-----------|---------------------|
| Confirmed malware | **Blocked** |
| AI-suspected malware | **Warning only** (not blocked) |
| Cached artifacts (`pnpm store`) | May **skip** network check — run `pnpm store prune` if testing |
| Private registries | Not supported |
| Offline | Does not work |

## When CI Socket (`socketcli`) is still required

`SOCKET_SECURITY_API_KEY` post-install scans remain required on PRs to `main` — deeper project analysis and PR comments.
