# lspctl v0.1.2 Launch Plan & Channel Copy

**Created:** 2026-12-08
**Target release:** `v0.1.2` (`https://github.com/spiritledsoftware/lspctl`)
**Brand assets:** `assets/brand/` (see `.agents/brand.md`)
**Demo media:** `assets/demo/lspctl-agent-rename.mp4` (native video for X/Reddit/Discord) and `assets/demo/lspctl-agent-rename.webp` (README)

---

## 1. Readiness Gate (SLC Check)

`lspctl` `v0.1.2` clears Simple, Lovable, Complete right now:
- **Simple:** One clear job (language-server code intelligence and guarded refactors over a JSON-only CLI).
- **Lovable:** Single Rust binary, Homebrew + checksum-verified installers + crates.io, warm per-session Owners, bundled `lspctl skill install`, and a real side-by-side Tokio rename demo.
- **Complete:** Cross-platform (`linux`, `macos`, `windows`), reference-tested (`rust-analyzer`, `typescript-language-server`, `basedpyright`), offline `lspctl schema --full`, and hardened `v0.1.2` mutation safety.

**Launch strategy:** Ship Wave 1 now on `v0.1.2` instead of sitting in stealth waiting for built-in server defaults. Keep built-in server defaults (`v0.2.0`) as Wave 2 ("zero-config LSP for coding agents") so you earn two distinct launch waves from real engineering milestones.

---

## 2. Pre-Launch Checklist (Do Before Wave 1)

- [ ] Commit and push `assets/brand/`, updated `README.md`, and `.agents/` updates to `main`.
- [ ] Upload `assets/brand/social-preview.png` (or `social-preview-dark.png`) in GitHub Repo Settings -> General -> Social preview.
- [ ] Verify GitHub repo About description (`Language-server code intelligence for coding agents and shell scripts.`) and topics (`lsp`, `coding-agents`, `cli`, `rust`, `language-server`, `code-intelligence`).
- [ ] Smoke-test `brew install spiritledsoftware/tap/lspctl` and `lspctl skill install` on a clean shell.
- [ ] Record baseline numbers (GitHub stars, crates.io downloads, Homebrew installs) so Wave 1 lift is measurable.
- [ ] Block 2 to 3 hours right after posting to answer technical comments live on HN and X (the first 30 minutes drive both HN discussion depth and X reply/dwell ranking).

---

## 3. Staggered 5-Day Rollout

| Day | Timing | Channel | Asset Attached | Goal |
|---|---|---|---|---|
| **Day 1 (Tue or Wed)** | 8:30 to 9:30 AM ET | **Show HN** | Repo URL (`social-preview.png` on OG) | Flagship technical feedback, early adopters, stars |
| **Day 1** | 9:30 to 10:00 AM ET | **X (Launch Post + Reply 1)** | Native `lspctl-agent-rename.mp4` (>8s video) + repo URL in Post 1 | High-dwell demo clip + direct repo clicks on reposts |
| **Day 2** | Morning ET | **Reddit (`r/rust`)** | Native `lspctl-agent-rename.mp4` or text post + repo link | Rust systems architecture crowd (`cap-std`, warm Owners, `async-lsp`) |
| **Day 2** | Afternoon ET | **Agent Discords** (Pi, OpenCode, coding-agent servers) | `lspctl-agent-rename.mp4` + `brew` / `skill install` snippet | Hands-on users running terminal coding agents daily |
| **Day 3** | Morning ET | **Reddit (`r/ClaudeCode` or agent sub)** | Native `lspctl-agent-rename.mp4` + repo link | Harness-agnostic CLI + skill vs. grep/MCP discussion |
| **Day 3** | Afternoon ET (>60 min from any other X post) | **X (Post 2: Preview -> Apply architecture)** | `assets/brand/social-preview-dark.png` or `social-preview.png` | Share-via-DM / quote-tweet angle for security-minded devs |
| **Day 5** | Morning ET | **X (Post 3: Wave 1 feedback + what's next)** | Plain text or screenshot of top issue/PR | Compound momentum, tease built-in server defaults (`v0.2.0`) |

---

## 4. Ready-to-Post Copy

Every draft below follows `ian-voice` (point-first, concrete mechanisms, honest boundaries, zero hype adjectives, zero AI tells, zero em-dashes or semicolons in prose).

### A. Show HN

**Primary title (73 chars):**
> Show HN: lspctl, an LSP CLI with preview-before-apply for coding agents

**Alternate titles:**
- `Show HN: lspctl: language-server code intelligence CLI for coding agents`
- `Show HN: lspctl (standalone LSP CLI with warm sessions for coding agents)`

**URL:** `https://github.com/spiritledsoftware/lspctl`

**Founder top comment (post immediately after submitting):**

```markdown
Hi HN, I built `lspctl` because I kept watching terminal coding agents run a dozen `grep` calls for an overloaded method name like `.send(` on machines that already had `rust-analyzer` or `typescript-language-server` installed.

I wanted semantic navigation and refactors across whatever coding agent I happen to be using (Pi, Claude Code, Codex, OpenCode, or plain shell scripts) without maintaining per-harness MCP configs or paying tool-schema context overhead on every turn.

A few design choices I landed on in `v0.1.2`:

- **Warm per-session Owners:** The first query starts a background Owner per `(Workspace, server, effective config)` over authenticated loopback TCP and exits when idle, so `rust-analyzer` does not cold-start on every CLI call and you do not have to manage a global daemon.
- **Preview before apply:** `rename`, `format`, and `code-actions` never touch disk directly. They persist an immutable Preview with a contextual unified diff, and `lspctl apply` rechecks Workspace, server, authorization, and filesystem preconditions through `cap-std` before writing a durable Receipt (with no force-apply path if files changed underneath).
- **Declaration-bound Trust:** Repos can check in `.lspctl.toml`, and project-controlled server launch fields stay blocked until you approve a user-local Trust grant bound to that Workspace, server name, and declaration digest.
- **Strict JSON-only contract + bundled skill:** Every command (including `help`, `schema`, and errors) returns one versioned JSON object with explicit `error.retry` and `error.delivery` fields. `lspctl skill install` drops the workflow skill into a repo or home directory, and `lspctl raw` covers the long tail of LSP extensions.

The README has a side-by-side recording of Pi renaming `tokio::sync::mpsc::chan::Tx::send` to `send_value` (3 files, 5 edits). Baseline Pi took 12 discovery calls (20 total, 69s) while Pi with `lspctl` took 4 discovery calls (8 total, 54s). Both produced the exact same diff and passed tests, and `rust-analyzer` was pre-indexed for the `lspctl` run (it is one recorded demonstration, not a benchmark, and the full methodology and transcripts are in `docs/demo.md`).

Two real tradeoffs right now: `lspctl` launches stdio language servers you already have installed rather than installing them for you (you add a short TOML entry in your user config), and named queries take zero-based line and Unicode-scalar column positions rather than doing fuzzy symbol-name matching. I am currently thinking about built-in server defaults for common LSPs next so first-run setup drops to zero config.

Curious how others using terminal coding agents are wiring up LSPs right now, and which language servers or rough edges you would want handled out of the box.
```

---

### B. X (Twitter)

*Notes per `x-algorithm.md` and `ian-voice`: Plain text only (zero backticks, zero bullet lists, zero emojis). Attach `assets/demo/lspctl-agent-rename.mp4` natively (>8s clears `MIN_VIDEO_DURATION_MS`) alongside the main GitHub URL in Post 1 so reposts convert directly. Stay active replying for 30+ minutes.*

**Launch Post (Post 1, attach `assets/demo/lspctl-agent-rename.mp4`):**

```text
Coding agents should not need 12 greps to rename a Rust method when rust-analyzer is already on your machine.

I built lspctl, a Rust CLI that gives any terminal coding agent or shell script warm language-server intelligence without MCP setup. Every command returns versioned JSON, and renames persist an immutable diff Preview that gets rechecked before touching disk.

In this side-by-side Tokio rename demo (Tx::send to send_value, rust-analyzer pre-indexed), baseline Pi took 20 tool calls while Pi with lspctl took 8: https://github.com/spiritledsoftware/lspctl
```

**Launch Reply 1 (post right under Post 1):**

```text
Install on macOS/Linux with Homebrew (brew install spiritledsoftware/tap/lspctl), cargo install lspctl --locked, or the checksum-verified shell and PowerShell installers in the repo.

Then run lspctl skill install to hand your coding agent the workflow. Full demo methodology and sanitized transcripts are in docs/demo.md.
```

**Follow-Up Post (Day 3, attach `assets/brand/social-preview-dark.png`, space >60 min from any other post):**

```text
The scariest part of wiring a coding agent up to a language server is silent multi-file writes and untrusted repo configs.

In lspctl, rename and code-actions never edit files directly. They save an immutable Preview with a contextual diff, and apply rechecks filesystem preconditions through cap-std before writing a Receipt (if a file changed mid-run, it refuses with no force-apply flag). Committed .lspctl.toml server commands also stay blocked behind a per-workspace Trust grant bound to the config digest.

Full architecture notes are in the ADRs at https://github.com/spiritledsoftware/lspctl/tree/main/docs/adr
```

---

### C. Reddit: `r/rust`

**Title:**
> lspctl: a Rust LSP CLI for coding agents and shell scripts (warm per-session Owners, cap-std Preview/Apply, zero MCP)

**Body (attach `assets/demo/lspctl-agent-rename.mp4` or post as text with link):**

```markdown
I built `lspctl` (`v0.1.2`, MIT/Apache-2.0) to let terminal coding agents and shell scripts query installed LSP servers directly without embedding an editor or wiring up MCP servers.

Repo: https://github.com/spiritledsoftware/lspctl
Crates.io: https://crates.io/crates/lspctl

A few Rust implementation details folks here might find interesting:

- **Per-session background Owners (`ADR 0001`):** Rather than cold-starting `rust-analyzer` on every invocation or running a global daemon, the single `lspctl` binary automatically spawns a hidden background Owner per `(Workspace, server, effective config)` over authenticated loopback TCP and exits when idle.
- **Guarded `async-lsp` transport (`ADR 0006`):** One Cargo package using `async-lsp` for routing and middleware while owning bounded JSON-RPC framing, request cancellation, and serialization directly so `lspctl raw` preserves the difference between omitted params and explicit JSON `null`.
- **Capability-based filesystem confinement (`ADR 0004`, `ADR 0007`):** Mutation queries (`rename`, `format`, `code-actions`) never write to disk. They persist an immutable Preview with a contextual unified diff. `lspctl apply` opens the Workspace through `cap-std` / `cap-fs-ext`, revalidates every precondition (no force-apply path), journals staged changes, and records a durable Receipt (or stops safely for explicit Recovery).
- **Declaration-bound Trust (`ADR 0002`):** Committed `.lspctl.toml` launch fields require a user-local Trust grant bound to the canonical Workspace, server name, and config digest.

The README includes a side-by-side recording of Pi renaming `tokio::sync::mpsc::chan::Tx::send` to `send_value` across 3 files (5 edits). Baseline Pi used 12 discovery calls (20 total, 69s) vs. 4 discovery calls (8 total, 54s) with `lspctl` and its bundled skill (`lspctl skill install`), with `rust-analyzer` pre-indexed for the treatment run. That is one recorded demonstration, not a benchmark, and the full contract and transcripts are in `docs/demo.md`.

Right now `lspctl` launches stdio language servers you already have on `PATH` using a small TOML config (it does not install servers for you). Would love feedback on the Rust architecture, edge cases with `rust-analyzer` on large workspaces, or which LSP defaults would make first-run setup cleanest.
```

---

### D. Reddit: `r/ClaudeCode` (or coding-agent communities)

**Title:**
> Built lspctl: a standalone LSP CLI + agent skill so any terminal coding agent gets semantic navigation and diff-previewed renames without MCP

**Body (attach `assets/demo/lspctl-agent-rename.mp4`):**

```markdown
I got tired of watching terminal coding agents run 12+ greps for common method names like `.send(` on machines that already had `rust-analyzer`, `typescript-language-server`, or `basedpyright` installed, and I did not want to configure separate MCP servers for every harness I switch between.

I built `lspctl` (https://github.com/spiritledsoftware/lspctl), a standalone Rust CLI that exposes installed LSP servers over plain shell calls:

- Returns one versioned JSON object per invocation (`jq`-friendly, including `help`, `schema`, and errors).
- Keeps language servers warm in the background per workspace and config, exiting automatically when idle.
- Never edits files directly on `rename`, `format`, or `code-actions`. It persists an immutable Preview diff first, then `lspctl apply` rechecks filesystem preconditions before writing (so stale edits fail closed instead of clobbering changes).
- Ships a bundled agent skill via `lspctl skill install` (or `--global`) so Claude Code, Pi, Codex, OpenCode, or custom harnesses know the exact workflow without adding MCP tool schemas to every turn.

Quick install:
`brew install spiritledsoftware/tap/lspctl` (or `cargo install lspctl --locked`, plus shell/PowerShell installers in the README).

In the side-by-side Tokio rename demo in the README (`Tx::send` to `send_value`, 3 files, 5 edits, `rust-analyzer` pre-indexed), baseline Pi took 12 discovery calls (20 total, 69s) while Pi with `lspctl` took 4 discovery calls (8 total, 54s). Both got the exact right diff (one recorded demo, not a benchmark, full transcripts in `docs/demo.md`).

Honest current caveats: you still install your language server separately and add an 8-line TOML entry once in your user config, and named queries use zero-based line/column positions rather than fuzzy symbol lookup. Curious if folks here prefer a plain CLI + skill over MCP for LSP tooling, and which language servers you would want configured out of the box.
```

---

### E. Discord (Pi / OpenCode / Agent Builder Servers)

```markdown
Sharing a tool I just cut `v0.1.2` for: `lspctl`, a standalone Rust LSP CLI + bundled agent skill so terminal coding agents can query installed language servers (`rust-analyzer`, `typescript-language-server`, `basedpyright`, etc.) over plain shell calls without MCP setup.

- Warm per-workspace background Owners (no cold start per call, no global daemon)
- Versioned JSON output on every command (including `help`, `schema`, and structured retry/delivery errors)
- `rename`, `format`, and `code-actions` persist an immutable Preview diff first and recheck filesystem preconditions on `apply`
- `lspctl skill install` drops the workflow skill straight into `.agent/skills/lspctl` (or `--global`)

Here is a side-by-side clip of Pi renaming `Tx::send` in Tokio (baseline 20 tool calls / 69s vs. 8 tool calls / 54s with `lspctl`, `rust-analyzer` pre-indexed):
*(attach `assets/demo/lspctl-agent-rename.mp4`)*

Repo: https://github.com/spiritledsoftware/lspctl
Install: `brew install spiritledsoftware/tap/lspctl` (or `cargo install lspctl --locked`)

Still requires a quick 8-line TOML entry per server right now, and I am looking at built-in server defaults next. Would love to hear how it behaves on your repos or language servers.
```

---

## 5. Fast Replies for Predictable HN / Reddit Questions

- **"Why a CLI instead of an MCP server?"**
  Every coding agent already has a shell tool and knows how to pipe JSON through `jq`. A CLI works identically across Pi, Claude Code, Codex, OpenCode, and plain shell scripts without maintaining per-client MCP configs or loading a big MCP tool schema into every turn.
- **"Why not just `ripgrep` or `ast-grep`?"**
  `ripgrep` and `ast-grep` are great when you want fast text or syntax search with zero setup, and they do not resolve types, traits, re-exports, or cross-file semantic identity. On an overloaded method name like `.send(`, `rust-analyzer` already knows the exact five semantic references without grepping half the crate.
- **"Don't LLMs get zero-based line/column coordinates wrong?"**
  Yes, exact coordinates are a real tradeoff compared to fuzzy symbol-name wrappers. The bundled skill (`lspctl skill install`) instructs agents to inspect the declaration line first and point at the identifier start, and structured errors tell the agent when to adjust and retry rather than guessing silently.
- **"Why doesn't it install or auto-detect language servers yet?"**
  Keeping `v0.1.x` focused on a hardened protocol, warm Owner, Trust boundary, and Preview/Apply safety model first. Built-in server declarations/defaults are the obvious next step (`CONTEXT.md` already defines the concept) so common servers like `rust-analyzer`, `typescript-language-server`, and `basedpyright` work without manual TOML.

---

## 6. Post-Launch Loop (Day 6+)

- Capture verbatim user phrases, top objections, and language-server reports into `.agents/product-marketing.md` (`Customer Language`, `Objections`, `Learnings`).
- Log Wave 1 numbers (stars, installs, top referring channel) in `.agents/product-marketing.md` -> `Goals` / `Learnings`.
- Use the top friction point from Wave 1 (likely manual TOML config -> built-in server defaults) to frame the `v0.2.0` Wave 2 announcement.
