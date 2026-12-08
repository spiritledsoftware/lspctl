# Changelog

## [0.1.2](https://github.com/spiritledsoftware/lspctl/compare/v0.1.1...v0.1.2) (2026-09-08)

Full release notes: [docs/releases/v0.1.2.md](docs/releases/v0.1.2.md).

### Features

* add checksum-verified shell (`install.sh`) and PowerShell (`install.ps1`) release installers

### Bug Fixes

* harden Mutation Preview ordering, recursive directory membership checks, reservation release on preparation failure, and Recovery preservation of external filesystem changes
* preserve partial-result chunks across the Owner boundary, persist related diagnostic reports, and prevent Owner maintenance starvation under notification traffic
* bound unauthenticated Owner admission, handshakes, and language-server writes, and retire failed transports
* preserve Document synchronization after stale requests and failed reads, enforce explicit Workspace and server selection for external raw Documents, and keep Trust revocation independent of executable resolution

## [0.1.1](https://github.com/spiritledsoftware/lspctl/compare/v0.1.0...v0.1.1) (2026-09-03)

Full release notes: [docs/releases/v0.1.1.md](docs/releases/v0.1.1.md).

### Features

* replace whole-file Preview output with contextual unified diffs
* streamline the bundled companion agent skill for direct queries and guarded renames

### Bug Fixes

* reuse warm language-server Owners across transient shell, Pi, and mise environment changes while preserving meaningful server-environment isolation

## [0.1.0](https://github.com/spiritledsoftware/lspctl/releases/tag/v0.1.0) (2026-09-03)

Initial release of `lspctl`. Full release notes: [docs/releases/v0.1.0.md](docs/releases/v0.1.0.md).
