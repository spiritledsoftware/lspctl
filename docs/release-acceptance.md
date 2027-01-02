# Release acceptance

The CI matrix runs current stable on Ubuntu, macOS (GitHub-hosted `macos-15` by
default, switching to Blacksmith Apple Silicon `blacksmith-6vcpu-macos-latest`
only for PRs labeled `blacksmith`, still gated behind `core` and limited to
non-draft, non-bot Rust/release-surface PRs and manual dispatch), and Windows,
plus Rust 1.89 MSRV tests on Ubuntu. Ubuntu and Windows stable cells run Clippy
with warnings denied, tests with `--features fake-server`, and release archive
scaffolding checks; macOS runs nextest (`--features fake-server`) and release
archive scaffolding checks gated behind `core`. The primary Ubuntu stable cell
also checks formatting, that `lspctl schema --full` matches the checked contract
assets, stored-state compatibility fixtures, `release-gates.json`, and locked
Cargo packaging and source installation. `cargo deny` blocks RustSec vulnerabilities,
non-crates.io sources, and unreviewed licenses for the five release targets. See
[dependency review](dependency-review.md).

Product checks have no retry step. A clean rerun is allowed only for an
infrastructure failure and must retain both attempts.

## Candidate artifacts

`scripts/release/package.py` builds a target-native release binary and invokes
`build_archive.py`. The latter emits a deterministic target-named `.tar.gz`
or `.zip`, its SHA-256 sidecar, and a payload manifest. Archives contain the
binary, README, both licenses, `reference-servers.json`, `skills/lspctl/`, and
a manifest with `formatVersion`, `name`, the release version, target, source
commit, Rust version, `skillDigest`, `referenceServers`, and per-file paths,
byte counts, and SHA-256 checksums. The script rejects missing or symlinked
skill payloads.

`build_skill_archive.py` creates a separate versioned companion-skill ZIP with
a checksum and skill/schema digests derived from the verified
`assets/contract/catalog.json` contract.

`release.yml` validates release gates and dependencies, builds the companion
skill ZIP, and builds and smokes all five supported targets across Linux, macOS
(a single Blacksmith `blacksmith-6vcpu-macos-15` Apple Silicon runner), and Windows in parallel. Linux builds and
smokes inside architecture-native manylinux 2.28 containers; macOS builds both
`aarch64-apple-darwin` and `x86_64-apple-darwin` with a 12.0 deployment target
(smoking `x86_64-apple-darwin` under Rosetta 2); Windows uses the MSVC target.
Static audits reject a GLIBC symbol above 2.28, a Mach-O minimum above macOS 12,
or an unreviewed Windows runtime import/PE version. Every extracted archive is
smoked in its build job before build-provenance attestation and upload.

## Stored-state compatibility and gates

`tests/fixtures/stored-state/v1` is the immutable first-release compatibility
seed. `tests/fixtures/stored-state/v0.1.1` explicitly covers v0.1.1 with the
same payloads: the stored types did not change, and both deserialization tests
were run against the immutable v0.1.1 tag before copying its fixtures. CI checks
both seeds and exercises legacy recursive-Preview rejection and legacy Recovery
ownership restrictions in the Mutation tests.

Every future stable release must add fixtures and candidate migration coverage
for all earlier releases in the same major version. The JSON digest checker
and Rust deserialization tests prevent accidental format drift.

`release-gates.json` is the authoritative machine-readable list. Candidate
workflows fail if any gate is pending; gates are never represented by empty or
passing placeholder tests.
