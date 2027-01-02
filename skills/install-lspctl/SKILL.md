---
name: install-lspctl
description: Install lspctl, detect the current project's languages and installed stdio language servers, write user or project (.lspctl.toml) configuration with explicit Trust approval, install the bundled lspctl agent skill, and verify with capabilities and a smoke-test query. Use when the user asks to install or set up lspctl.
license: MIT OR Apache-2.0
---

# Install and Set Up `lspctl`

Follow these steps in order to install `lspctl`, wire it up for the current project, and verify a live language-server **Query**.

## 1. Check existing installation and platform

Check OS/architecture and whether `lspctl` is already on `PATH`:

- macOS / Linux: `uname -s && uname -m && command -v lspctl && lspctl version`
- Windows (PowerShell): `Get-Command lspctl -ErrorAction SilentlyContinue; lspctl version`

Supported release targets are Linux (`x86_64`, `aarch64`), macOS (`x86_64`, `arm64`), and Windows (`x86_64`). If `lspctl version` already returns `"ok": true`, skip to Step 3 unless the user wants to upgrade.

**Done when:** Platform and existing `lspctl` install status are known.

## 2. Install `lspctl`

Use the native installer for the user's platform:

- **Homebrew (macOS and Linux, when `brew` is available):**
  ```sh
  brew install spiritledsoftware/tap/lspctl
  ```
- **Shell installer (macOS and Linux, SHA-256 verified):**
  ```sh
  curl --proto '=https' --tlsv1.2 -LsSf https://raw.githubusercontent.com/spiritledsoftware/lspctl/main/install.sh | sh
  ```
  Installs into `~/.local/bin` by default (override with `LSPCTL_INSTALL_DIR`). If `~/.local/bin` is not on `PATH`, note how to add it to the user's shell rc file.
- **PowerShell installer (Windows `x86_64`, SHA-256 verified):**
  ```powershell
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; irm https://raw.githubusercontent.com/spiritledsoftware/lspctl/main/install.ps1 | iex
  ```
  Installs into `%LOCALAPPDATA%\Programs\lspctl`.
- **Cargo fallback (Rust 1.89+):**
  ```sh
  cargo install lspctl --locked
  ```

**Done when:** `lspctl version` succeeds on `PATH` and returns `"ok": true`.

## 3. Detect project languages and installed language servers

Inspect the current **Workspace** root for language manifests (`Cargo.toml`, `tsconfig.json`, `package.json`, `pyproject.toml`, `go.mod`, `CMakeLists.txt`, `compile_commands.json`, etc.) and check which stdio language servers are already on `PATH`:

| Language | Manifest signals | Common executable | `args` | Routes (`language_id` -> `extensions`) |
| --- | --- | --- | --- | --- |
| Rust | `Cargo.toml` | `rust-analyzer` | `[]` | `rust` -> `[".rs"]` |
| TypeScript / JS | `tsconfig.json`, `package.json` | `typescript-language-server` (or `vtsls`) | `["--stdio"]` | `typescript` -> `[".ts", ".mts", ".cts"]`, `typescriptreact` -> `[".tsx"]`, `javascript` -> `[".js", ".mjs", ".cjs"]`, `javascriptreact` -> `[".jsx"]` |
| Python | `pyproject.toml`, `requirements.txt` | `basedpyright-langserver` or `pyright-langserver` (or `ty` with `["server"]`) | `["--stdio"]` | `python` -> `[".py", ".pyi"]` |
| Go | `go.mod` | `gopls` | `[]` | `go` -> `[".go"]` |
| C / C++ | `CMakeLists.txt`, `compile_commands.json` | `clangd` | `[]` | `c` -> `[".c", ".h"]`, `cpp` -> `[".cc", ".cpp", ".hpp"]` |

`lspctl` launches installed stdio language servers and does not install them itself. If a server needed for this project is missing from `PATH`, ask the user before installing it through the language's package manager (for example `rustup component add rust-analyzer`, `npm install -g typescript-language-server typescript`, `uv tool install basedpyright`, `go install golang.org/x/tools/gopls@latest`, or `brew install llvm`).

**Done when:** Every target language for this project has a verified stdio server executable on `PATH`, or the user explicitly chose to skip it.

## 4. Configure `lspctl` (user config or project `.lspctl.toml`)

Inspect the installed binary's configuration schemas first:

```sh
lspctl schema config user
lspctl schema config project
```

Ask the user which scope they want if they have not already specified one:

- **User configuration** (path reported by `lspctl schema config user` in `.result.resolvedPath`): reusable across every repository on this machine and requires no per-repo **Trust grant**.
- **Project configuration** (`.lspctl.toml` in the canonical **Workspace** root): shared in git with teammates and agents. Project-controlled launch fields require an explicit, declaration-bound **Trust grant** before execution.

Read any existing configuration file before editing, and preserve unrelated servers and routes. Both files are strict versioned TOML (`version = 1`) with no shell, environment-variable, or `~` expansion. Each route entry takes `{ server, language_id, extensions }`. In user configuration, `[servers.<name>]` takes `executable` plus optional `args`, `cwd`, `environment`, `initialization_options`, `settings`, `request_timeout`, and `published_diagnostics_wait`. In project `.lspctl.toml`, `[servers.<name>]` takes only `executable`, `args`, `cwd`, `environment`, `initialization_options`, and `settings`; `request_timeout` and `published_diagnostics_wait` are rejected as unknown fields.

Example configuration for a Rust + TypeScript project:

```toml
version = 1
default_server = "rust"

routes = [
  { server = "rust", language_id = "rust", extensions = [".rs"] },
  { server = "typescript", language_id = "typescript", extensions = [".ts", ".mts", ".cts"] },
  { server = "typescript", language_id = "typescriptreact", extensions = [".tsx"] },
]

[servers.rust]
executable = "rust-analyzer"

[servers.typescript]
executable = "typescript-language-server"
args = ["--stdio"]
```

Validate the written configuration without starting a server:

```sh
lspctl trust status --workspace . --server <name>
```

If project **Trust** is required (`trust status` returns `result.records[].state` equal to `untrusted` or `changed`, or `capabilities` returns `error.code == "project_trust_required"` with `digest`, or `error.code == "project_trust_changed"` with `currentDigest` and `changedFields`):

1. Show the user the exact Workspace URI, server name, declaration digest (`currentDigest`, or `digest` when untrusted), and `requiredCommand`.
2. Run `lspctl trust grant --workspace . --server <name> --digest <digest>` only after explicit user approval. Never broaden to `trust grant --all`.

**Done when:** `lspctl trust status --workspace . --server <name>` succeeds for every configured server and Trust is authorized where required.

## 5. Install the bundled `lspctl` coding-agent skill

Ask whether the user wants the bundled workflow skill installed in this repository or globally, then run:

```sh
lspctl skill install           # writes ./.agent/skills/lspctl
lspctl skill install --global  # writes ~/.agent/skills/lspctl
```

Pass `--replace` only after confirming with the user if `skill_install_conflict` reports an existing unmanaged directory.

**Done when:** `lspctl skill install` returns `"ok": true` (or the user opted out).

## 6. Verify end-to-end with `capabilities` and a smoke-test Query

For each configured server, verify launch, initialization, and normalized provider support:

```sh
lspctl capabilities --workspace . --server <name>
```

Then run one read-only **Query** against a real source file in the project:

```sh
lspctl document-symbols --workspace . --server <name> --file <source-file>
```

If an early query returns empty while the language server finishes background indexing, check `lspctl session status --workspace . --server <name>` (inspect `.result.progress`) and retry once indexing clears.

Report the installed `lspctl` version, configuration file path, configured servers and Trust state, installed skill path, and smoke-test results concisely.

**Done when:** `lspctl capabilities` and `lspctl document-symbols` return `"ok": true` for every configured server.
