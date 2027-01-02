#!/usr/bin/env python3
"""Portable checks for deterministic release archive scaffolding."""

from __future__ import annotations

import hashlib
import importlib.util
import io
import json
import os
import platform
import signal
import subprocess
import sys
import tarfile
import tempfile
import unittest
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "scripts/release/build_archive.py"
SKILL_ARCHIVE = ROOT / "scripts/release/build_skill_archive.py"
VERIFY_ARCHIVE = ROOT / "scripts/release/verify_archive.py"
FLOOR_AUDIT = ROOT / "scripts/release/audit_runtime_floor.py"
SOAK = ROOT / "scripts/release/soak.py"
INSTALLER = ROOT / "install.sh"
WINDOWS_INSTALLER = ROOT / "install.ps1"


def load_script(path: Path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    sys.path.insert(0, str(path.parent))
    try:
        spec.loader.exec_module(module)
    finally:
        sys.path.pop(0)
    return module


class ReleaseArchiveTests(unittest.TestCase):
    @unittest.skipUnless(sys.platform == "win32", "PowerShell validation runs on Windows")
    def test_windows_installer_parses(self) -> None:
        subprocess.run(
            [
                "powershell",
                "-NoProfile",
                "-Command",
                f"[scriptblock]::Create((Get-Content -Raw '{WINDOWS_INSTALLER}')) | Out-Null",
            ],
            check=True,
        )

    @unittest.skipIf(sys.platform == "win32", "the shell installer supports Linux and macOS")
    def test_shell_installer_verifies_and_installs_release_archive(self) -> None:
        system = {"Darwin": "apple-darwin", "Linux": "unknown-linux-gnu"}[platform.system()]
        architecture = {"arm64": "aarch64", "aarch64": "aarch64", "x86_64": "x86_64"}[platform.machine()]
        target = f"{architecture}-{system}"
        with tempfile.TemporaryDirectory() as temporary:
            temporary = Path(temporary)
            binary = temporary / "lspctl"
            binary.write_bytes(b"test lspctl binary\n")
            skill = temporary / "skill"
            skill.mkdir()
            (skill / "SKILL.md").write_text("# lspctl\n", encoding="utf-8")
            release = temporary / "release"
            subprocess.run(
                [
                    sys.executable,
                    str(ARCHIVE),
                    "--binary", str(binary),
                    "--target", target,
                    "--version", "1.2.3",
                    "--commit", "0123456789abcdef",
                    "--rust-version", "rustc 1.89.0",
                    "--skill-dir", str(skill),
                    "--output-dir", str(release),
                ],
                check=True,
            )
            fake_bin = temporary / "bin"
            fake_bin.mkdir()
            curl = fake_bin / "curl"
            curl.write_text(
                "#!/bin/sh\n"
                "while [ $# -gt 0 ]; do\n"
                "  case \"$1\" in\n"
                "    -o) output=$2; shift 2 ;;\n"
                "    --proto) shift 2 ;;\n"
                "    -*) shift ;;\n"
                "    *) url=$1; shift ;;\n"
                "  esac\n"
                "done\n"
                "cp \"$LSPCTL_TEST_RELEASE/${url##*/}\" \"$output\"\n",
                encoding="utf-8",
            )
            curl.chmod(0o755)
            install_dir = temporary / "installed"
            environment = {
                **os.environ,
                "PATH": f"{fake_bin}{os.pathsep}{os.environ['PATH']}",
                "LSPCTL_INSTALL_DIR": str(install_dir),
                "LSPCTL_RELEASE_ROOT": "https://fixture.invalid/releases",
                "LSPCTL_TEST_RELEASE": str(release),
                "LSPCTL_VERSION": "1.2.3",
            }
            subprocess.run(["sh", str(INSTALLER)], check=True, env=environment)
            self.assertEqual((install_dir / "lspctl").read_bytes(), binary.read_bytes())

            archive = release / f"lspctl-v1.2.3-{target}.tar.gz"
            archive.write_bytes(archive.read_bytes() + b"tampered")
            result = subprocess.run(["sh", str(INSTALLER)], text=True, capture_output=True, env=environment)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("checksum mismatch", result.stderr)

    def test_runtime_floor_parsers_reject_newer_requirements(self) -> None:
        audit = load_script(FLOOR_AUDIT)
        self.assertEqual(
            audit.linux_floor("Version: GLIBC_2.17 GLIBC_2.28")["requiredGlibc"],
            "2.28",
        )
        with self.assertRaises(SystemExit):
            audit.linux_floor("Version: GLIBC_2.34")
        self.assertEqual(
            audit.macos_floor(
                "cmd LC_BUILD_VERSION\n  minos 12.0\n      sdk 15.5\n     tool LD\n  version 1167.5\n"
            )["minimumOs"],
            "12.0",
        )
        self.assertEqual(
            audit.macos_floor(
                "      cmd LC_VERSION_MIN_MACOSX\n  cmdsize 16\n  version 10.15\n      sdk 11.0\n"
            )["minimumOs"],
            "10.15",
        )
        with self.assertRaises(SystemExit):
            audit.macos_floor("cmd LC_BUILD_VERSION\n  minos 13.0\n")
        dependents = "    KERNEL32.dll\n    bcryptprimitives.dll\n    combase.dll\n"
        headers = "  10.00 operating system version\n  6.00 subsystem version\n"
        self.assertEqual(audit.windows_floor(dependents, headers)["encodedOsVersion"], "10.00")
        with self.assertRaises(SystemExit):
            audit.windows_floor("    future.dll\n", headers)
        with self.assertRaises(SystemExit):
            audit.windows_floor("    VCRUNTIME140.dll\n", headers)

    def test_archives_contain_a_verified_manifest(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            temporary = Path(temporary)
            skill = temporary / "skill"
            skill.mkdir()
            (skill / "SKILL.md").write_text("# lspctl\n", encoding="utf-8")

            for target, extension in (("x86_64-unknown-linux-gnu", "tar.gz"), ("x86_64-pc-windows-msvc", "zip")):
                binary = temporary / ("lspctl.exe" if "windows" in target else "lspctl")
                binary.write_bytes(b"production binary\n")
                output = temporary / target
                subprocess.run(
                    [
                        sys.executable,
                        str(ARCHIVE),
                        "--binary",
                        str(binary),
                        "--target",
                        target,
                        "--version",
                        "1.2.3",
                        "--commit",
                        "0123456789abcdef",
                        "--rust-version",
                        "rustc 1.89.0",
                        "--skill-dir",
                        str(skill),
                        "--output-dir",
                        str(output),
                    ],
                    check=True,
                )
                archive = output / f"lspctl-v1.2.3-{target}.{extension}"
                prefix = f"lspctl-v1.2.3-{target}"
                if extension == "zip":
                    with zipfile.ZipFile(archive) as contents:
                        manifest = json.loads(contents.read(f"{prefix}/manifest.json"))
                        names = contents.namelist()
                else:
                    with tarfile.open(archive) as contents:
                        manifest = json.loads(contents.extractfile(f"{prefix}/manifest.json").read())
                        names = contents.getnames()
                self.assertIn(f"{prefix}/skills/lspctl/SKILL.md", names)
                self.assertEqual(manifest["version"], "1.2.3")
                self.assertTrue(manifest["skillDigest"].startswith("sha256:"))
                self.assertEqual(
                    manifest["referenceServers"]["rustAnalyzer"]["version"],
                    "2026-08-31",
                )
                checksum = (output / f"lspctl-v1.2.3-{target}.{extension}.sha256").read_text(encoding="ascii")
                self.assertTrue(checksum.startswith(hashlib.sha256(archive.read_bytes()).hexdigest()))
                subprocess.run([sys.executable, str(VERIFY_ARCHIVE), str(archive), "--target", target, "--version", "1.2.3"], check=True)

    def test_archives_are_reproducible_and_reject_tampered_payloads(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            temporary = Path(temporary)
            binary = temporary / "lspctl"
            binary.write_bytes(b"production binary\n")
            skill = temporary / "skill"
            skill.mkdir()
            (skill / "SKILL.md").write_text("# lspctl\n", encoding="utf-8")
            base = [sys.executable, str(ARCHIVE), "--binary", str(binary), "--target", "x86_64-unknown-linux-gnu", "--version", "1.2.3", "--commit", "0123456789abcdef", "--rust-version", "rustc 1.89.0", "--skill-dir", str(skill)]
            first, second = temporary / "first", temporary / "second"
            subprocess.run([*base, "--output-dir", str(first)], check=True, env={**os.environ, "SOURCE_DATE_EPOCH": "315532800"})
            subprocess.run([*base, "--output-dir", str(second)], check=True, env={**os.environ, "SOURCE_DATE_EPOCH": "315532800"})
            archive = first / "lspctl-v1.2.3-x86_64-unknown-linux-gnu.tar.gz"
            self.assertEqual(archive.read_bytes(), (second / archive.name).read_bytes())
            checksum = archive.with_suffix(".gz.sha256")
            checksum.write_text("0" * 64 + f"  {archive.name}\n", encoding="ascii")
            result = subprocess.run([sys.executable, str(VERIFY_ARCHIVE), str(archive), "--target", "x86_64-unknown-linux-gnu", "--version", "1.2.3"], text=True, capture_output=True)
            self.assertNotEqual(result.returncode, 0)

    def test_companion_skill_archive_has_manifest_and_digests(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            output = Path(temporary) / "output"
            subprocess.run([sys.executable, str(SKILL_ARCHIVE), "--version", "1.2.3", "--schema-json", str(ROOT / "assets/contract/catalog.json"), "--output-dir", str(output)], check=True)
            archive = output / "lspctl-agent-skill-v1.2.3.zip"
            with zipfile.ZipFile(archive) as contents:
                manifest = json.loads(contents.read("lspctl-agent-skill-v1.2.3/manifest.json"))
                self.assertIn("lspctl-agent-skill-v1.2.3/skills/lspctl/SKILL.md", contents.namelist())
            self.assertEqual(manifest["version"], "1.2.3")
            self.assertTrue(manifest["skillDigest"].startswith("sha256:"))
            self.assertTrue(manifest["schemaDigest"].startswith("sha256:"))

    @unittest.skipIf(sys.platform == "win32", "POSIX symlink test")
    def test_release_scripts_reject_symlink_inputs(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            temporary = Path(temporary)
            binary = temporary / "lspctl"
            binary.write_bytes(b"production binary\n")
            binary_link = temporary / "lspctl-link"
            binary_link.symlink_to(binary)
            skill = temporary / "skill"
            skill.mkdir()
            (skill / "SKILL.md").write_text("# lspctl\n", encoding="utf-8")
            skill_link = temporary / "skill-link"
            skill_link.symlink_to(skill)
            output = temporary / "out"

            for command in (
                [sys.executable, str(FLOOR_AUDIT), "--binary", str(binary_link), "--target", "x86_64-unknown-linux-gnu"],
                [
                    sys.executable,
                    str(ARCHIVE),
                    "--binary", str(binary_link),
                    "--target", "x86_64-unknown-linux-gnu",
                    "--version", "1.2.3",
                    "--commit", "0123456789abcdef",
                    "--rust-version", "rustc 1.89.0",
                    "--skill-dir", str(skill),
                    "--output-dir", str(output),
                ],
                [
                    sys.executable,
                    str(ARCHIVE),
                    "--binary", str(binary),
                    "--target", "x86_64-unknown-linux-gnu",
                    "--version", "1.2.3",
                    "--commit", "0123456789abcdef",
                    "--rust-version", "rustc 1.89.0",
                    "--skill-dir", str(skill_link),
                    "--output-dir", str(output),
                ],
                [
                    sys.executable,
                    str(SKILL_ARCHIVE),
                    "--version", "1.2.3",
                    "--schema-json", str(ROOT / "assets/contract/catalog.json"),
                    "--skill-dir", str(skill_link),
                    "--output-dir", str(output),
                ],
            ):
                result = subprocess.run(command, text=True, capture_output=True)
                self.assertNotEqual(result.returncode, 0, f"expected symlink rejection for {command}")
                self.assertIn("missing or unsafe", result.stderr, f"expected symlink error message for {command}")

    def test_verify_archive_rejects_stray_entries_outside_prefix(self) -> None:
        with tempfile.TemporaryDirectory() as temporary:
            temporary = Path(temporary)
            binary = temporary / "lspctl"
            binary.write_bytes(b"production binary\n")
            skill = temporary / "skill"
            skill.mkdir()
            (skill / "SKILL.md").write_text("# lspctl\n", encoding="utf-8")
            output = temporary / "out"
            target = "x86_64-unknown-linux-gnu"
            subprocess.run(
                [
                    sys.executable,
                    str(ARCHIVE),
                    "--binary", str(binary),
                    "--target", target,
                    "--version", "1.2.3",
                    "--commit", "0123456789abcdef",
                    "--rust-version", "rustc 1.89.0",
                    "--skill-dir", str(skill),
                    "--output-dir", str(output),
                ],
                check=True,
            )
            original = output / f"lspctl-v1.2.3-{target}.tar.gz"
            tampered = temporary / original.name
            with tarfile.open(original, "r:gz") as source, tarfile.open(tampered, "w:gz") as destination:
                for member in source.getmembers():
                    destination.addfile(member, source.extractfile(member))
                stray = tarfile.TarInfo("README.md")
                payload = b"stray outside prefix\n"
                stray.size = len(payload)
                destination.addfile(stray, io.BytesIO(payload))
            tampered.with_suffix(".gz.sha256").write_text(
                f"{hashlib.sha256(tampered.read_bytes()).hexdigest()}  {tampered.name}\n",
                encoding="ascii",
            )
            result = subprocess.run(
                [sys.executable, str(VERIFY_ARCHIVE), str(tampered), "--target", target, "--version", "1.2.3"],
                text=True,
                capture_output=True,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("outside", result.stderr)

    @unittest.skipIf(sys.platform == "win32", "Unix descendant traversal test")
    def test_soak_unix_descendants_traverses_grandchildren(self) -> None:
        soak = load_script(SOAK)
        child_script = (
            "import subprocess, sys, time; "
            "grandchild = subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(30)']); "
            "print(grandchild.pid, flush=True); "
            "time.sleep(30)"
        )
        grandchild_pid: int | None = None
        with subprocess.Popen(
            [sys.executable, "-c", child_script],
            stdout=subprocess.PIPE,
            text=True,
        ) as child:
            try:
                assert child.stdout is not None
                grandchild_pid = int(child.stdout.readline().strip())
                descendants = soak.unix_descendants(os.getpid())
                self.assertIn(child.pid, descendants)
                self.assertIn(grandchild_pid, descendants)
            finally:
                if grandchild_pid is not None:
                    try:
                        os.kill(grandchild_pid, signal.SIGKILL)
                    except ProcessLookupError:
                        pass
                child.kill()
                child.wait()


if __name__ == "__main__":
    unittest.main()
