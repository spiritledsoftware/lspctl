<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/lockup-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/lockup-light.png">
    <img alt="lspctl" src="assets/brand/lockup-light.png" width="420">
  </picture>
</p>

<p align="center">
  <a href="https://crates.io/crates/lspctl"><img src="https://img.shields.io/crates/v/lspctl.svg" alt="Crates.io"></a>
  <a href="https://github.com/spiritledsoftware/lspctl/actions/workflows/ci.yml"><img src="https://github.com/spiritledsoftware/lspctl/actions/workflows/ci.yml/badge.svg" alt="Acceptance"></a>
  <a href="LICENSE-MIT"><img src="https://img.shields.io/crates/l/lspctl.svg" alt="License"></a>
</p>

<p align="center"><strong>Language-server code intelligence for coding agents and shell scripts.</strong></p>

`lspctl` queries installed Language Server Protocol servers from the terminal so coding agents and shell scripts get compiler-accurate navigation and refactors without an editor or MCP setup. Every call returns one versioned JSON object and reuses warm background language-server sessions between invocations.

- Query definitions, references, hover, symbols, and pull or published diagnostics across your workspace.
- Preview renames, formatting, and code actions as contextual diffs before touching disk, with stale-state checks and durable Receipts.
- Keep language servers warm per workspace and config with no global daemon to manage.
- Share `.lspctl.toml` safely in git behind declaration-bound Trust grants.
- Run on Linux, macOS, and Windows with any stdio language server, plus `lspctl skill install` for coding agents and `lspctl raw` for uncovered methods.

## See lspctl in action

![Animated product walkthrough of lspctl: semantic references, Preview diff inspection, Apply with Receipt, and stale-file rejection on Tokio's Tx::send rename](assets/demo/lspctl-demo.webp)

[Download the 1080p MP4](assets/demo/lspctl-demo.mp4?raw=1).

Walkthrough of renaming `tokio::sync::mpsc::chan::Tx::send` to `send_value`: text search floods an agent with unrelated `.send(` matches across Tokio, while a warm `lspctl` session resolves the exact 5 semantic locations across 3 files, renders an inspectable Preview diff before touching disk, applies with a durable Receipt, and fails closed (`preview_stale`, exit 6) if a file changes underneath.

## Install with your coding agent

Paste this prompt into your coding agent inside any project:

```text
Follow the instructions at https://raw.githubusercontent.com/spiritledsoftware/lspctl/main/skills/install-lspctl/SKILL.md to install and set up lspctl for this project.
```

Your agent installs `lspctl`, detects this repo's languages and installed language servers, writes your user config or project `.lspctl.toml` (with explicit Trust approval), installs the bundled `lspctl` skill, and verifies setup with a live query.

## Manual install

### Homebrew

```sh
brew install spiritledsoftware/tap/lspctl
```

### Install script (Linux and macOS)

```sh
curl --proto '=https' --tlsv1.2 -LsSf https://raw.githubusercontent.com/spiritledsoftware/lspctl/main/install.sh | sh
```

The script installs the latest release to `~/.local/bin` after verifying its
SHA-256 checksum. Set `LSPCTL_INSTALL_DIR` to choose another directory.

### Install script (Windows PowerShell)

```powershell
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; irm https://raw.githubusercontent.com/spiritledsoftware/lspctl/main/install.ps1 | iex
```

The script installs the x86-64 release to `%LOCALAPPDATA%\Programs\lspctl` after
verifying its SHA-256 checksum.

### Cargo

Install from [crates.io](https://crates.io/crates/lspctl) with Rust 1.89 or newer:

```sh
cargo install lspctl --locked
```

Verify the installation with `lspctl version | jq`. Prebuilt archives and
SHA-256 checksums are also available on the
[Releases page](https://github.com/spiritledsoftware/lspctl/releases).

`lspctl` launches language servers but does not install them. Install the server
you want to use separately. The examples below also use
[`jq`](https://jqlang.org/) to format and select JSON output.

## Quick start

### 1. Configure a language server

Find the native user configuration path:

```sh
lspctl schema config user | jq -r '.result.resolvedPath'
```

Create that file with a server declaration and route. For example, if
`rust-analyzer` is on `PATH`:

```toml
version = 1
default_server = "rust"

routes = [
  { server = "rust", language_id = "rust", extensions = [".rs"] },
]

[servers.rust]
executable = "rust-analyzer"
```

### 2. Query your code

Run these from a Rust workspace:

```sh
lspctl capabilities --workspace . --server rust | jq '.result'

lspctl definition --workspace . --server rust \
  --file src/main.rs --line 12 --column 8 | jq '.result'

lspctl references --workspace . --server rust \
  --file src/main.rs --line 12 --column 8 \
  --include-declaration true | jq '.result'
```

Source lines and columns are zero-based Unicode-scalar positions. A server may
answer an early navigation query before background indexing finishes. Inspect
progress and retry after it clears when an expected result is empty:

```sh
lspctl session status --workspace . --server rust | jq '.result.progress'
```

### 3. Install the companion agent skill

Install the bundled workflow guidance so coding agents use `lspctl` directly:

```sh
lspctl skill install
```

This writes `./.agent/skills/lspctl` in the current working directory. Use
`lspctl skill install --global` to install it under your home directory
instead. Existing unmanaged files are not replaced without `--replace`.

## Preview and apply changes

Mutation queries never edit files directly. They persist an immutable Preview
for inspection:

```sh
preview_id=$(
  lspctl rename --workspace . --server rust \
    --file src/main.rs --line 12 --column 8 --new-name replacement |
  jq -r '.result.previewId'
)

lspctl preview show "$preview_id" | jq -r '.result.diff'
lspctl apply "$preview_id" | jq
```

Before applying, `lspctl` rechecks the inspected Preview against the Workspace,
server configuration, authorization, and filesystem state. Every completed
Application records a durable Receipt, and stale changes have no force-apply
path.

## Project configuration and Trust

A repository may commit a `.lspctl.toml` using the same `version`, `routes`, and
`servers` structure as the user configuration. Project-controlled server launch
fields require an explicit, declaration-bound Trust grant before execution.

When Trust is required, inspect the structured `project_trust_required` error
and run its `error.data.requiredCommand` only after approving the reported
Workspace, server, and declaration digest. User configuration and explicit CLI
launch fields do not require a project Trust grant.

## Discover the JSON contract

The CLI is JSON-only, including help and errors:

```sh
lspctl help | jq                         # compact command index
lspctl help definition | jq              # one command
lspctl schema definition | jq            # exact input and output schemas
lspctl schema --full > lspctl-schema.json  # complete registry for tooling
```

Branch on stable fields such as `ok`, `error.code`, `error.retry`, and
`error.delivery` rather than parsing messages. The installed binary's schema is
the source of truth for its command syntax.

## Development

```sh
cargo fmt --all -- --check
cargo clippy --locked --all-targets --features fake-server -- -D warnings
cargo test --locked --all-targets --features fake-server
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for contributor setup and release details, [CHANGELOG.md](CHANGELOG.md) and [docs/releases/v0.1.2.md](docs/releases/v0.1.2.md) for release notes and tested platform floors, and [SECURITY.md](SECURITY.md) for private vulnerability reporting.

## License

Licensed under either [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your
option.
