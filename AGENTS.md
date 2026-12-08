# `lspctl` Project Instructions

## Agent skills

### Issue tracker

Issues and specs are tracked in GitHub Issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the five default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

This repo uses the single-context layout. See `docs/agents/domain.md`.

## Testing

Keep the test suite lean: every test must prove a non-obvious invariant, boundary, failure mode, or cross-component contract that a stronger existing test does not already cover. Prefer one representative behavioral test over matrix variants, mocked plumbing, or helper-only unit tests. When in doubt about whether a test pulls its weight, omit or delete it.
