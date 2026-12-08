#!/usr/bin/env python3
"""Portable checks for deterministic release archive scaffolding."""

from __future__ import annotations

import os
import platform
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "scripts/release/build_archive.py"
VERIFY_ARCHIVE = ROOT / "scripts/release/verify_archive.py"
INSTALLER = ROOT / "install.sh"
WINDOWS_INSTALLER = ROOT / "install.ps1"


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


if __name__ == "__main__":
    unittest.main()
