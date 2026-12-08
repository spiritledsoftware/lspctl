# Security policy

## Reporting a vulnerability

Report vulnerabilities privately through GitHub's private vulnerability reporting:
[report a vulnerability](https://github.com/spiritledsoftware/lspctl/security/advisories/new) (open the repository's **Security** tab, then select **Report a vulnerability**). Do not open a public issue, pull request, or discussion for a security problem.

Include what you can of:

- what the problem is, and what an attacker gains
- the `lspctl` version (`lspctl version`) or commit, OS and architecture, and language server involved
- steps to reproduce, or a proof of concept
- any JSON output or `--trace-protocol` logs that help, with private paths and credentials removed

## What happens next

We read every report, reply on the advisory, and keep you posted while we confirm and fix it. Once a fix is released, we publish the advisory and credit you if you wish. This is a small project, so there is no bounty and no fixed response SLA.

## Supported versions

Only the latest release and `main` receive security fixes. There are no long-term release branches.

## Scope

`lspctl` runs locally with your privileges to launch language servers, maintain per-session **Owners**, and apply inspected **Previews** to your **Workspace**. These areas are in scope:

- project `.lspctl.toml` **Trust grant** bypasses or declaration-digest confusion ([ADR 0002](docs/adr/0002-bind-project-trust-to-server-declarations.md))
- **Workspace** confinement or path-traversal escapes during **Mutation** **Application**, **Recovery**, or `lspctl skill install` ([ADR 0004](docs/adr/0004-apply-exact-previews-with-recoverable-transactions.md), [ADR 0007](docs/adr/0007-use-capability-based-workspace-filesystem-access.md))
- **Stale Preview** bypasses or unauthorized **Mutation** execution
- another local user reaching or spoofing an **Owner** loopback endpoint, handshake token, or session state ([ADR 0001](docs/adr/0001-use-per-session-background-owners.md))
- `install.sh`, `install.ps1`, or release archive verification accepting an unverified or tampered binary

Language servers configured in your user-local config or explicitly approved via a **Trust grant** run with your local privileges by design.
