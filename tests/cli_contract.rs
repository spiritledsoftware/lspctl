use std::process::{Command, Output};

use serde_json::{Value, json};

#[test]
fn invalid_cli_emits_a_structured_failure_without_stderr() {
    let output = run_lspctl(&["-V"]);

    assert_eq!(output.status.code(), Some(2));
    assert!(output.stderr.is_empty());
    assert_eq!(output.stdout.last(), Some(&b'\n'));

    let envelope: Value = serde_json::from_slice(&output.stdout).unwrap();
    assert_eq!(envelope["schemaVersion"], 1);
    assert_eq!(envelope["ok"], false);
    assert_eq!(envelope["command"], json!([]));
    assert_eq!(envelope["error"]["category"], "input");
    assert_eq!(envelope["error"]["code"], "invalid_arguments");
    assert_eq!(envelope["error"]["stage"], "parse_cli");
    assert_eq!(envelope["error"]["delivery"], "not_applicable");
    assert_eq!(envelope["error"]["retry"], "never");
    assert_eq!(
        envelope["error"]["data"]["problems"][0]["code"],
        "invalid_value"
    );
}

fn run_lspctl(arguments: &[&str]) -> Output {
    Command::new(env!("CARGO_BIN_EXE_lspctl"))
        .args(arguments)
        .output()
        .unwrap()
}
