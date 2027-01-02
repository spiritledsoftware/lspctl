# Product Marketing Context

**Document version:** v2
**Last updated:** 2026-12-08

## Product Overview
**One-liner:** Language-server code intelligence for coding agents and shell scripts.
**What it does:** `lspctl` is a standalone Rust CLI that queries installed Language Server Protocol (LSP) servers without embedding an editor. Every invocation returns one versioned JSON object, reuses warm per-session background Owners so servers do not cold-start on every call, and turns language-server edits into immutable, inspectable Previews with durable Receipts instead of writing blindly to disk.
**Product category:** Agent-facing LSP CLI / Semantic code intelligence tool for coding agents and shell automation.
**Product type:** Open-source developer CLI tool (single Rust binary, dual-licensed MIT or Apache-2.0, distributed via Homebrew, checksum-verified shell/PowerShell installers, crates.io, and GitHub Releases) plus a bundled agent skill (`lspctl skill install`).
**Business model:** Free, open-source (`spiritledsoftware/lspctl`).
**Visual identity:** Magnifying-Glass Prism brand system documented in `.agents/brand.md` with production assets in `assets/brand/`.

## Target Audience
**Target companies:** Individual developers, AI-native engineers, and small-to-mid engineering teams working in typed codebases (Rust, TypeScript, Python, Go, C/C++) using terminal coding agents or scripted workflows.
**Decision-makers:** Individual developers, staff/principal engineers, and agent-harness builders adopting tools bottom-up.
**Primary use case:** Giving terminal coding agents (Pi, Claude Code, Codex, OpenCode, Gemini CLI, custom harnesses) compiler-accurate navigation (`definition`, `references`, `hover`, `document-symbols`, `workspace-symbols`, diagnostics) and safe multi-file refactors (`rename`, `format`, `resolve-code-action`) over plain shell calls without MCP lock-in or an embedded IDE.
**Jobs to be done:**
- Refactor and rename symbols across a real codebase accurately without burning turns on blind `grep` loops or editing unrelated text matches.
- Give any shell-capable coding agent semantic code intelligence once, without configuring per-harness MCP servers or editor plugins.
- Automate and script language-server queries from shell pipelines with deterministic JSON envelopes, exit codes, and fail-closed safety checks.
**Use cases:**
- Semantic rename across a large typed codebase (propose Preview, inspect contextual diff, apply with precondition checks, keep Receipt).
- Replacing sprawling `rg`/`grep` exploration with direct `definition`, `references`, `hover`, and pull/published diagnostics queries.
- Checking a `.lspctl.toml` into a shared repo with declaration-bound Trust grants so teammates and agents cannot silently execute untrusted project launch commands.
- Calling uncovered LSP or server-specific extensions via `lspctl raw` and debugging server behavior with `--trace-protocol`.

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---|---|---|---|
| Terminal Coding-Agent User (Pi, Claude Code, Codex, OpenCode) | Fewer wasted turns, accurate refactors, low setup friction across harnesses | Agents waste 10 to 20 greps on overloaded names like `send`, miss semantic call sites, or require brittle MCP configs per harness | One CLI + `lspctl skill install` gives any shell-capable agent warm LSP queries and diff-inspected renames |
| Agent Harness & Skill Builder | Deterministic JSON, stable error codes, offline schema, no silent side effects | Thin LSP wrappers return inconsistent prose, hide staleness, or write to disk mid-run | Strictly versioned JSON envelopes (`ok`, `error.code`, `error.retry`, `error.delivery`), offline `lspctl schema --full`, and `lspctl raw` |
| Security-Minded Repo Maintainer / Tech Lead | Safe shared configs, bounded blast radius when agents edit files | Committing server launch configs risks arbitrary command execution, and autonomous multi-file edits can race with local changes | Declaration-bound Trust grants per canonical Workspace and Preview-before-Apply precondition revalidation with crash Recovery |

## Problems & Pain Points
**Core problem:** Terminal coding agents navigate and refactor code with text search (`grep`/`rg`) and file reads. On non-trivial typed codebases, text search floods context with false positives on common symbol names, burns turns and tokens, and still risks missing semantic references or making partial edits.
**Why alternatives fall short:**
- **Text search (`rg`/`grep`) and regex edits:** Blind to types, traits, scopes, and imports. Turns a simple rename into a dozen exploratory searches and manual edits.
- **MCP LSP bridges (`serena`, `cclsp`, `agent-lsp`, `lsp-mcp`):** Require per-harness MCP setup, add tool-schema context overhead on every turn, do not compose naturally in shell scripts, and rarely enforce immutable Preview/Apply/Receipt/Recovery boundaries.
- **Harness-native LSP plugins (Claude Code plugins, IDE-embedded LSP):** Tied to one coding agent or editor, so they do not carry across mixed harnesses or shell automation.
- **One-shot LSP CLI scripts:** Cold-start `rust-analyzer`, `tsserver`, or `basedpyright` on every command, making repeated queries painfully slow.
**What it costs them:** Wasted agent turns and tokens on blind search loops, broken refactors on overloaded symbols, duplicated MCP configuration across every agent they run, and anxiety about letting an agent silently rewrite multiple files.
**Emotional tension:** Frustration watching a frontier model run 12 greps for `.send(` when `rust-analyzer` already knows the exact 5 call sites, paired with skepticism toward handing an autonomous agent silent multi-file write authority or executing untrusted repo configs.

## Competitive Landscape
**Direct:** `lsp-cli` (LSAP) bridges LSP servers to agents via CLI, but falls short on `lspctl`'s strict JSON-only offline schema contract, immutable Preview/Apply/Receipt/Recovery mutation pipeline, `cap-std` filesystem confinement, and declaration-bound project Trust grants.
**Direct (different transport):** MCP LSP servers (`serena`, `cclsp`, `agent-lsp`, `lsp-mcp`) expose LSP over MCP, but lock workflows to MCP harnesses, consume prompt context with tool definitions, resist shell composition (`jq`/pipes), and generally lack Preview-before-Apply staleness revalidation and recoverable transaction journals.
**Secondary:** Harness-built-in LSP tools (Claude Code LSP plugins, Cursor/VS Code/Zed) are convenient inside one product, but unavailable to other terminal agents (Pi, Codex, OpenCode, custom scripts) or headless automation.
**Secondary:** Structural AST tools (`ast-grep`) are fast and zero-server for syntax patterns, but remain syntax-only with no cross-file type resolution, compiler diagnostics, or semantic rename.
**Indirect:** `ripgrep` + manual `edit` loops need zero setup and work on every language, but remain purely textual, noisy on overloaded names, and error-prone on multi-file refactors.

## Differentiation
**Key differentiators:**
- **CLI + bundled skill, zero MCP lock-in:** Works with any agent that has a shell tool and any shell script. `lspctl skill install` gives agents the exact workflow.
- **Warm per-session background Owners:** Automatically runs one background Owner per `(Workspace, server, config)` over authenticated loopback TCP and exits when idle (no global daemon or OS service to install, and failures stay isolated).
- **Guarded Mutation pipeline (Preview -> Inspect -> Apply -> Receipt -> Recovery):** `rename`, `format`, and `resolve-code-action` never edit files directly. They persist an immutable Preview with contextual unified diffs. `apply` rechecks Workspace, server, authorization, and filesystem preconditions with no force-apply shortcut, confines writes via `cap-std`, journals the plan, and records a durable Receipt.
- **Declaration-bound project Trust:** Committed `.lspctl.toml` launch fields cannot execute without a user-local Trust grant bound to canonical Workspace, server name, declaration digest, and resolved executable path.
- **Self-describing JSON-only contract:** Every command, including `help`, `schema`, and errors, emits one versioned JSON object with explicit retry and delivery semantics (`error.code`, `error.retry`, `error.delivery`).
- **Long-tail escape hatch & tracing:** `lspctl raw` covers any unwrapped LSP or server extension method, and `--trace-protocol` puts exact JSON-RPC traces inside the JSON envelope.
- **Cross-platform Rust binary with provenance:** Single binary for Linux (`x86_64`/`aarch64`), macOS (`x86_64`/Apple Silicon), and Windows (`x86_64`) with SHA-256 verification and GitHub build-provenance attestations.
**How we do it differently:** Treats agent-facing LSP access as a hardened, deterministic systems boundary (warm Owner, versioned JSON contract, immutable Preview transactions, declaration-bound Trust) rather than a thin MCP adapter or prompt-tuned wrapper.
**Why that's better:** Runs identically across every shell-capable coding agent, avoids cold-start latency, and fails closed instead of silently corrupting files or running untrusted repo commands.
**Why customers choose us:** They want real language-server precision in terminal agents without adopting MCP glue, sacrificing mutation safety, or locking into one agent harness.

## Objections
| Objection | Response |
|---|---|
| "My agent already has `rg` and `ast-grep`. Why add LSP?" | Text and syntax search do not resolve types, traits, or cross-file symbol identity. In our recorded Tokio `Tx::send` rename demo, baseline Pi needed 12 discovery calls (20 total) while Pi + `lspctl` resolved all 5 semantic edits in 4 discovery calls (8 total) with an inspectable diff before touching disk. |
| "Why a CLI instead of an MCP server?" | Every coding agent already runs shell commands and parses JSON. A CLI works the same way across Pi, Claude Code, Codex, OpenCode, and shell scripts without configuring MCP per client or paying tool-schema context overhead on every turn. |
| "Does `lspctl` install language servers for me?" | No. `lspctl` launches stdio language servers you already have installed (`rust-analyzer`, `typescript-language-server`, `basedpyright`, etc.) using a short TOML route in your user config. |
| "Do LLMs mess up zero-based line/column inputs?" | Named queries take zero-based line and Unicode-scalar column positions, and the bundled skill guides agents on pointing at the identifier and reading structured errors. Coordinate precision is a real tradeoff versus fuzzy-name wrappers, in exchange for exact, unambiguous LSP semantics. |
| "Isn't letting an agent run LSP renames risky?" | Read-only queries never edit Workspace files (only `execute-command --apply-edits` preauthorizes server-initiated edits). `rename`, `format`, and `resolve-code-action` return an immutable Preview with a contextual unified diff. `apply` revalidates filesystem preconditions and refuses stale previews with no force-apply path. |

**Anti-persona:** Developers who only code inside a GUI IDE (Cursor, VS Code, Zed) and never run terminal agents or shell scripts, or teams looking for a zero-config language-server package manager/installer today.

## Switching Dynamics
**Push:** Watching coding agents burn 12+ grep calls chasing an overloaded method name, breaking call sites during multi-file refactors, or maintaining separate MCP setups for every coding agent.
**Pull:** One `brew install spiritledsoftware/tap/lspctl` + `lspctl skill install`, warm LSP sessions, works with any terminal agent, and guarded Preview -> Apply diffs with durable Receipts.
**Habit:** `grep`, `rg`, `read`, and `edit` are already built into every agent with zero configuration.
**Anxiety:** Worries about language-server cold-start/indexing time and RAM, writing TOML config manually for each server, and security risks from executing language servers configured inside cloned repos.

## Customer Language
**How they describe the problem:**
- *(Working hypotheses until verbatim post-launch quotes arrive)*
- "My coding agent keeps grepping for `.send(` and burning half its context window."
- "I don't want to configure three different MCP servers just to get go-to-definition in Claude Code and Pi."
- "Why is my agent doing regex find-and-replace when `rust-analyzer` is already installed on this machine?"
**How they describe us:**
- *(Capture verbatim quotes from HN/Reddit/X/GitHub replies after launch)*
**Words to use:** language-server code intelligence, coding agents, shell scripts, warm sessions, Owner, Preview, inspect before applying, Receipt, Recovery, Trust grant, versioned JSON, fail closed, zero MCP lock-in.
**Words to avoid:** MCP server (it is a CLI, not MCP), seamless, magical, effortless, revolutionary, autonomous platform, benchmark (when citing the single Tokio demo), atomic/transactional (without qualification, per ADR 0004).
**Glossary:**
| Term | Meaning |
|---|---|
| Agent | A software process that invokes shell commands and consumes structured results (avoid: user, client). |
| Query | An agent's request for semantic code intelligence from a language server (avoid: command, operation). |
| Owner | Long-lived background process holding one initialized language-server session per `(Workspace, server, config)` (avoid: daemon, broker). |
| Mutation | A language-server-proposed change to one or more files (avoid: write, fix). |
| Preview | An identified, immutable representation of one Mutation inspectable before authorization (avoid: diff, plan). |
| Application | An Agent-authorized attempt to commit one Preview to the filesystem (avoid: execution, write). |
| Stale Preview | A Preview whose bound Workspace, server identity, authorization, or filesystem preconditions no longer match. |
| Receipt | Durable record of the terminal outcome of one Application or Recovery (avoid: log, result). |
| Recovery | Resolution of a failed Application whose filesystem state could not be restored automatically. |
| Trust grant | User-local authorization for one Workspace's named project server declaration digest (avoid: allowlist). |
| Workspace | The filesystem tree presented to a language server as context (avoid: project, repository). |

## Brand Voice
Grounded in Ian's public/technical voice (`ian-voice` skill) and existing `lspctl` docs (`README.md`, `docs/demo.md`, `docs/releases/v0.1.2.md`).

| Attribute | Means | Doesn't mean | Example line |
|---|---|---|---|
| Mechanism-first & concrete | Lead with what the tool runs, returns, or prevents using exact commands, counts, and failure modes | Dry spec-ese with no human point of view | "Mutation queries never edit files directly. They persist an immutable Preview for inspection." |
| Epistemically honest | State real boundaries, preconditions, and caveats flatly in the same breath as the result | Hedging, apologizing, or underselling real strengths | "It is a demonstration, not a benchmark or a general productivity claim." |
| Builder-to-builder plain | Short words, plain verbs, and natural causal flow (`because`, `so`, `which`) like one engineer explaining a tool to another | Corporate polish, hype adjectives, or broetry | "`lspctl` launches language servers but does not install them." |
| Strict on safety boundaries | Use uncontracted stress (`do not`, `never`, `no force-apply path`) when stating invariants | Scolding or alarmist | "Every completed Application records a durable Receipt, and stale changes have no force-apply path." |

**Tone by context:**
- Support / Issues: Direct, diagnostic, answer first, exact commands and next steps, zero apology loops.
- Launch (Show HN / Reddit / Release notes): Lead with the concrete problem and mechanism, share the Tokio demo with its exact caveats, invite real technical feedback.
- Errors / CLI docs: Exact structured fields (`error.code`, `error.retry`, `error.delivery`) and the exact next action, no cleverness.
- Social (X / Discord): Plain text, 1 to 2 short paragraphs, no Markdown backticks/bullets/emojis on X, lead with the pain point or demo clip, pair native video with the repo URL on X.
- README / Landing: Point-first hero, immediate visual proof (Tokio demo), fast install + quick start, honest scope boundaries.
**Terms we own:** `Owner`, `Preview`, `Application`, `Receipt`, `Recovery`, `Trust grant`, `Query`, `lspctl skill install`.
**Never use (and why):**
- Em-dashes (`—`), en-dashes (`–`), spaced hyphens (` - `), or semicolons (`;`) in prose (breaks Ian's punctuation voice. Use periods, plain commas, or parentheses instead).
- "Seamless", "effortless", "game-changer", "supercharge", "revolutionary" (hype adjectives with zero mechanism).
- "Benchmark" or "general speedup" when describing the Tokio demo (evidence is one pair of runs with pre-indexed `rust-analyzer`, and overclaiming destroys credibility on HN/Reddit).
- Unqualified "atomic" or "transactional" for multi-file writes (per ADR 0004, no cross-platform filesystem guarantees crash-atomic multi-file edits. `lspctl` advertises LSP `undo` plus explicit `Recovery`).
- "MCP server" to describe `lspctl` (wrong category, and being a plain CLI is a core differentiator).

## Proof Points
**Metrics:**
- Recorded Tokio rename demo (`docs/demo.md`, `tokio-1.53.1`, renaming `tokio::sync::mpsc::chan::Tx::send` to `send_value`, 3 files / 5 semantic edits, `gpt-5.6-sol` on Pi `0.84.4`, `rust-analyzer` pre-indexed):
  - Discovery tool calls: 12 (baseline) vs. 4 (`lspctl`)
  - Total tool calls: 20 (baseline) vs. 8 (`lspctl`)
  - Raw wall time: 69s (baseline) vs. 54s (`lspctl`)
  - Diff accuracy: both matched ground truth byte-for-byte and passed `cargo test -p tokio --features full,test-util --lib sync::mpsc`. Treatment inspected a 5-edit Preview and recorded a durable Receipt.
- Release & platform coverage (`v0.1.6`): Linux (`x86_64`/`aarch64` glibc), macOS (`x86_64`/Apple Silicon), Windows (`x86_64` MSVC), tested against `rust-analyzer`, `typescript-language-server`, and `basedpyright`, with SHA-256 checksums and GitHub build-provenance attestations.
**Customers:** *(Add notable users, teams, or harnesses adopting `lspctl` post-launch)*
**Testimonials:**
> *(None captured yet. Collect verbatim quotes from HN/Reddit/X/GitHub after launch)*
**Value themes:**
| Theme | Proof |
|---|---|
| Fewer blind search calls | Tokio rename demo: 4 discovery calls / 8 total vs. 12 discovery / 20 total on baseline Pi (`docs/demo.md`) |
| Inspectable, fail-closed mutations | Preview -> Inspect -> Apply -> Receipt pipeline, `cap-std` confinement, stale-preview rejection with no force-apply path (ADR 0004, ADR 0007) |
| Safe shared repo config | Declaration-bound Trust grants per canonical Workspace and config digest (ADR 0002) |
| Warm sessions, zero daemon setup | Per-session background Owners over authenticated loopback TCP that exit when idle (ADR 0001) |
| Harness-agnostic & scriptable | JSON-only CLI + `lspctl skill install` + offline `lspctl schema --full` + `lspctl raw` |

## Goals
**Business goal:** Drive open-source adoption of `lspctl` `v0.1.6` among terminal coding-agent users (Pi, Claude Code, Codex, OpenCode), gather real-world feedback across language servers and agent harnesses, and build momentum ahead of future releases (such as built-in server defaults).
**Conversion action:** Install `lspctl` (`brew install spiritledsoftware/tap/lspctl`, installer script, or `cargo install lspctl --locked`), run `lspctl skill install`, and test a semantic query or rename on a real repo.
**Current metrics:** `v0.1.6` is the current public release (record GitHub stars, crates.io downloads, and Homebrew installs).

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|
| 2026-12-08 | Keep social preview graphics ultra-minimal (mark + `lspctl` + 5-word subtitle, zero footer strips) and anchor the visual identity on the Magnifying-Glass Prism with glass glare overprint. | Founder visual review during brand creation. | Social cards, README visuals, launch graphics | active |

## Changelog
*Newest first. One line per revision: what changed and why.*
- v2 (2026-12-08) — Locked Magnifying-Glass Prism brand identity (linked `.agents/brand.md`), aligned goals for `v0.1.2` launch, logged social-card minimalism learning, and cleaned punctuation to match `ian-voice`.
- v1 (2026-12-08) — Initial auto-drafted context from the `lspctl` codebase, ADRs, `docs/demo.md`, and `ian-voice`.
