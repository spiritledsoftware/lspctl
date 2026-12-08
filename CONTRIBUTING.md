# Contributing to lspctl

Thanks for helping. `lspctl` is early, so bug reports are as valuable as code. By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Reporting bugs and asking for features

Open a [GitHub issue](https://github.com/spiritledsoftware/lspctl/issues/new/choose) using the bug report or feature request form. For bugs, include `lspctl version`, your language server and version, and the relevant JSON output or `--trace-protocol` trace with private details removed. Report security problems privately instead, following [SECURITY.md](SECURITY.md).

## Before you write code

For anything larger than a small fix, open an issue first or comment on an existing one so we can align on the approach before you spend time on it. Architecture decisions live in [docs/adr/](docs/adr/), and [CONTEXT.md](CONTEXT.md) defines the canonical domain vocabulary used in code, schemas, CLI output, and docs.

## Setting up

You need:

- Rust 1.89 or newer ([rustup](https://rustup.rs)) with `rustfmt` and `clippy`
- Python 3 (for contract schema, stored-state fixture, and release-script checks)
- Linux, macOS, or Windows

Run the local checks:

```sh
cargo fmt --all -- --check
cargo clippy --locked --all-targets --features fake-server -- -D warnings
cargo test --locked --all-targets --features fake-server
python3 scripts/release/check_schema.py
python3 scripts/release/check_stored_state.py
python3 tests/release_scripts.py
python3 scripts/release/check_gates.py
```

Read [AGENTS.md](AGENTS.md) before making changes.

## Making a change

- Keep a pull request focused on one change, with lean tests that prove a non-obvious invariant, boundary, failure mode, or cross-component contract.
- Respect the project's core invariants: per-session warm **Owners** ([ADR 0001](docs/adr/0001-use-per-session-background-owners.md)), declaration-bound `.lspctl.toml` **Trust grants** ([ADR 0002](docs/adr/0002-bind-project-trust-to-server-declarations.md)), guarded **Preview** / **Application** / **Receipt** / **Recovery** ([ADR 0004](docs/adr/0004-apply-exact-previews-with-recoverable-transactions.md)), and `cap-std` **Workspace** confinement ([ADR 0007](docs/adr/0007-use-capability-based-workspace-filesystem-access.md)).
- Keep the CLI JSON-only and update `assets/contract/` whenever command syntax, inputs, or output schemas change. `scripts/release/check_schema.py` verifies that `lspctl schema --full` matches the checked-in contract.
- Preserve stored-state compatibility for earlier releases in the same major version. See [docs/release-acceptance.md](docs/release-acceptance.md).
- Update `README.md`, `CONTEXT.md`, or `skills/lspctl/` when changing user-facing behavior or vocabulary. Record hard-to-reverse decisions in `docs/adr/`.
- Title the pull request as a [Conventional Commit](https://www.conventionalcommits.org): `feat: ...` for user-visible additions, `fix: ...` for bug fixes, or `docs:`, `perf:`, `revert:`, `refactor:`, `test:`, `build:`, `ci:`, `chore:`, `style:`. A scope is optional (`fix(owner): ...`), and `!` after the type (`feat!: ...`) marks a breaking change. Pull requests are squashed on merge so the PR title becomes the commit subject on `main`, and the `Conventional Commit title` check enforces this format.

AI-assisted contributions are welcome. `lspctl` itself is built that way. You are responsible for what you submit: read it, test it, and be ready to explain it.

## Releases

Releases are automated with [release-please](https://github.com/googleapis/release-please). Each merge to `main` updates a release pull request that bumps `Cargo.toml` and `Cargo.lock` and appends user-facing changes to [CHANGELOG.md](CHANGELOG.md). `feat`, `fix`, `perf`, `revert`, and `docs` titles each get an entry while other types stay hidden. Before `1.0`, `feat` and breaking changes bump the minor version and `fix` bumps the patch version.

Merging the release pull request creates the git tag and a draft GitHub Release, then invokes the `Release` workflow. That workflow runs the full release acceptance matrix (cross-OS verification, `cargo deny`, nightly reference-server smoke and soak suites, manylinux 2.28 / macOS 12 / Windows 10 runtime-floor audits, native archive smoke tests, and GitHub build-provenance attestations), uploads the release archives and companion skill ZIP, publishes the crate to crates.io, publishes the GitHub Release, and updates `Formula/lspctl.rb` in [spiritledsoftware/homebrew-tap](https://github.com/spiritledsoftware/homebrew-tap) via the `Homebrew` workflow.

- Change the Homebrew formula template in `scripts/release/homebrew_formula.sh`, never directly in the tap.
- If a release step fails, fix it and dispatch `Release` with the tag (`gh workflow run release.yml -f tag=v0.2.0`). It resumes idempotently for that tag.
- To update the Homebrew tap alone, dispatch `Homebrew` with the tag (`gh workflow run homebrew.yml -f tag=v0.2.0`).
- To release a specific version instead of the proposed bump, put `Release-As: 0.2.0` in the body of a commit on `main`.

## License

`lspctl` is dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your option. Contributions are accepted under the same terms.
