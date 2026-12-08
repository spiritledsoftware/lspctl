<!-- What this changes and why. Link the issue it fixes: "Fixes #123". -->

## Checks

<!-- Tick what you ran. CONTRIBUTING.md says what each one needs. -->

- [ ] `cargo fmt --all -- --check` and `cargo clippy --locked --all-targets --features fake-server -- -D warnings`
- [ ] Targeted or full tests (`cargo test --locked --all-targets --features fake-server`)
- [ ] Contract schema, stored-state fixtures, and release-script checks updated if applicable
- [ ] `README.md`, `CONTEXT.md`, `skills/lspctl/`, or `docs/adr/` updated if user-facing behavior, vocabulary, or decisions changed
