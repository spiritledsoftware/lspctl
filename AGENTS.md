# `lspctl` Project Instructions

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the five default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

This repo uses the single-context layout. See `docs/agents/domain.md`.

## CLI Contract & Agent Ergonomics

- **JSON-only stdout (`--help` is intentionally minified JSON):** Every `lspctl` invocation—including `lspctl --help`, `lspctl help`, and argument errors—emits one compact (minified) UTF-8 JSON envelope followed by a newline on stdout (`stderr` is empty unless serialization fails). This is a frozen v1 machine contract (`assets/contract/catalog.json`); do not replace stdout with prose or pretty-printed JSON. Pipe to `jq` when inspecting visually.
- **Help and schema discovery:** `-h` and `-V` are rejected. `--help` is only an alias at the root (`lspctl --help`) and on command groups (`lspctl <group> --help`, e.g., `preview`, `recovery`, `receipt`, `state`, `trust`, `session`, `skill`). For leaf commands, run `lspctl help <command path>` (e.g., `lspctl help definition`). Use `lspctl schema <subject>` or `lspctl schema --full` for exact Draft 2020-12 schemas.
- **0-based Unicode-scalar coordinates:** Named source position flags (`--line`, `--column`, `--start-line`, `--start-column`, `--end-line`, `--end-column`) are zero-based Unicode-scalar coordinates pointing at the identifier, not indentation or punctuation. Returned LSP positions retain `context.resultPositionEncoding` (often `utf-16`); never copy a returned LSP `character` into `--column` without converting against the source line.
- **Guarded Mutation workflow:** Mutations never edit files directly. Run `rename` (or another Mutation Query) to persist an immutable `Preview`, inspect it with `lspctl preview show <previewId>` (checking `conflicts`, `staleReasons`, `plan.operations`, and `diff`), then commit with `lspctl apply <previewId>` to record a durable `Receipt`. Stale Previews fail closed with no force-apply path. See `skills/lspctl/SKILL.md` for full Query, Mutation, and Trust workflows.

## Testing

Keep the test suite lean: every test must prove a non-obvious invariant, boundary, failure mode, or cross-component contract that a stronger existing test does not already cover. Prefer one representative behavioral test over matrix variants, mocked plumbing, or helper-only unit tests. When in doubt about whether a test pulls its weight, omit or delete it.
