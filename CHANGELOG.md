# Changelog

## [0.1.7](https://github.com/spiritledsoftware/lspctl/compare/v0.1.6...v0.1.7) (2027-01-02)


### Bug Fixes

* guard $/progress token matching and fix runtime, mutation, config, and release bugs ([#119](https://github.com/spiritledsoftware/lspctl/issues/119)) ([4efe5e5](https://github.com/spiritledsoftware/lspctl/commit/4efe5e57406f0ef179eec43b73c37a0c3580e393))


### Performance

* **planner:** poc — evaluate line-index on WorkspaceEditPlanner [ADOPT] ([#125](https://github.com/spiritledsoftware/lspctl/issues/125)) ([6ff3d21](https://github.com/spiritledsoftware/lspctl/commit/6ff3d217846efe2c57fc1a20bcdeb94893dd4363))


### Documentation

* fix verified documentation drift across live docs ([#111](https://github.com/spiritledsoftware/lspctl/issues/111)) ([0ca9ab9](https://github.com/spiritledsoftware/lspctl/commit/0ca9ab94384af60caf995ebedfa11a0c8466c876))
* tighten AGENTS.md CLI contract pointers ([#122](https://github.com/spiritledsoftware/lspctl/issues/122)) ([39f6850](https://github.com/spiritledsoftware/lspctl/commit/39f68504a9a93539ee7ddbb2f88909b4b59b330f))

## [0.1.6](https://github.com/spiritledsoftware/lspctl/compare/v0.1.5...v0.1.6) (2026-12-26)


### Performance

* **ci:** adopt nextest, fold cargo-deny into core, add timeouts and parallel verification ([#101](https://github.com/spiritledsoftware/lspctl/issues/101)) ([011cbbd](https://github.com/spiritledsoftware/lspctl/commit/011cbbdc04a0677fb9461710d6afd19385c80d8e))


### Documentation

* document CLI JSON contract and agent ergonomics ([#106](https://github.com/spiritledsoftware/lspctl/issues/106)) ([1df92d4](https://github.com/spiritledsoftware/lspctl/commit/1df92d43d833dcdfaa3e95a22ab8d7b5251c21fb))

## [0.1.5](https://github.com/spiritledsoftware/lspctl/compare/v0.1.4...v0.1.5) (2026-12-14)


### Bug Fixes

* **session:** drain reader frames before dispatch and retire owner endpoint before stop reply ([#93](https://github.com/spiritledsoftware/lspctl/issues/93)) ([a16ac72](https://github.com/spiritledsoftware/lspctl/commit/a16ac72736ba9d45f143b94ce1643d44ef306aad))

## [0.1.4](https://github.com/spiritledsoftware/lspctl/compare/v0.1.3...v0.1.4) (2026-12-09)


### Documentation

* add demo video and agent-driven install skill ([4f288b8](https://github.com/spiritledsoftware/lspctl/commit/4f288b888ddbd37aa631573d2949005454ef7d17))

## [0.1.3](https://github.com/spiritledsoftware/lspctl/compare/v0.1.2...v0.1.3) (2026-12-08)


### Bug Fixes

* **release:** derive skillVersion from CARGO_PKG_VERSION and sync catalog binaryVersion ([#87](https://github.com/spiritledsoftware/lspctl/issues/87)) ([07c98da](https://github.com/spiritledsoftware/lspctl/commit/07c98da7120d36956056340c8d52243062f06c68))


### Documentation

* add brand identity assets and v0.1.2 launch plan ([99b69a3](https://github.com/spiritledsoftware/lspctl/commit/99b69a3229780a4c09158c276e8c7eca30231459))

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
