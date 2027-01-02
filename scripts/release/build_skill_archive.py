#!/usr/bin/env python3
"""Build the standalone, deterministic companion-skill archive."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import zipfile
from pathlib import Path

from build_archive import is_symlink_or_junction, payload_files, sha256, skill_digest, write_zip


ROOT = Path(__file__).resolve().parents[2]


def catalog_digest(schema_path: Path) -> str:
    value = json.loads(schema_path.read_text(encoding="utf-8"))
    catalog = value.get("result", value).get("catalog", value)
    if not isinstance(catalog, dict) or catalog.get("contractVersion") != 1:
        raise SystemExit("skill schema is not a v1 lspctl catalog")
    bytes_ = json.dumps(catalog, sort_keys=True, separators=(",", ":")).encode()
    return f"sha256:{hashlib.sha256(bytes_).hexdigest()}"


def manifest(files: list[tuple[str, Path]], version: str, skill: str, schema: str) -> bytes:
    value = {
        "formatVersion": 1,
        "name": "lspctl-agent-skill",
        "version": version,
        "skillDigest": skill,
        "schemaDigest": schema,
        "files": [
            {"path": f"skills/lspctl/{relative}", "sha256": f"sha256:{sha256(path)}", "bytes": path.stat().st_size}
            for relative, path in files
        ],
    }
    return (json.dumps(value, sort_keys=True, separators=(",", ":")) + "\n").encode()


def write(path: Path, files: list[tuple[str, Path]], contents: bytes, prefix: str) -> None:
    epoch = max(315532800, int(os.environ.get("SOURCE_DATE_EPOCH", "0")))
    entries = [
        (f"skills/lspctl/{relative}", source.read_bytes(), 0o644)
        for relative, source in files
    ]
    entries.append(("manifest.json", contents, 0o644))
    write_zip(path, entries, prefix, epoch)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--version", required=True)
    parser.add_argument("--schema-json", required=True, type=Path)
    parser.add_argument("--skill-dir", type=Path, default=ROOT / "skills/lspctl")
    parser.add_argument("--output-dir", required=True, type=Path)
    arguments = parser.parse_args()
    if is_symlink_or_junction(arguments.skill_dir) or not arguments.skill_dir.is_dir():
        raise SystemExit(f"skill directory is missing or unsafe: {arguments.skill_dir}")
    files = payload_files(arguments.skill_dir.resolve())
    contents = manifest(files, arguments.version, skill_digest(files), catalog_digest(arguments.schema_json))
    prefix = f"lspctl-agent-skill-v{arguments.version}"
    arguments.output_dir.mkdir(parents=True, exist_ok=True)
    archive = arguments.output_dir / f"{prefix}.zip"
    write(archive, files, contents, prefix)
    with zipfile.ZipFile(archive) as verification:
        if verification.read(f"{prefix}/manifest.json") != contents or f"{prefix}/skills/lspctl/SKILL.md" not in verification.namelist():
            raise SystemExit("companion skill archive verification failed")
    archive.with_suffix(".zip.sha256").write_text(f"{sha256(archive)}  {archive.name}\n", encoding="ascii")
    print(archive)


if __name__ == "__main__":
    main()
