#!/usr/bin/env python3
"""Audit Flyway SQL migration filenames for sequence gaps and duplicates."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

MIGRATION_RE = re.compile(r"^V(\d+)__([a-zA-Z0-9_]+)\.sql$")


def audit_migrations(migration_dir: Path) -> tuple[list[int], list[str]]:
    """Return (sorted_versions, errors) for SQL files inside migration_dir."""
    if not migration_dir.is_dir():
        return [], [f"Migration directory not found: {migration_dir}"]

    versions: list[int] = []
    seen: dict[int, str] = {}
    errors: list[str] = []

    for entry in sorted(migration_dir.iterdir()):
        if not entry.is_file() or entry.suffix != ".sql":
            continue
        match = MIGRATION_RE.match(entry.name)
        if not match:
            errors.append(f"Invalid Flyway filename: {entry.name}")
            continue
        ver = int(match.group(1))
        if ver in seen:
            errors.append(f"Duplicate migration version V{ver}: {seen[ver]} and {entry.name}")
        else:
            seen[ver] = entry.name
            versions.append(ver)

    versions.sort()
    for expected, actual in enumerate(versions, start=1):
        if expected != actual:
            errors.append(f"Version sequence gap or mismatch: expected V{expected}, found V{actual}")
            break

    return versions, errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit Flyway SQL migrations.")
    parser.add_argument(
        "--dir",
        default="backend/src/main/resources/db/migration",
        help="Path to Flyway migration directory",
    )
    args = parser.parse_args()

    versions, errors = audit_migrations(Path(args.dir))
    for err in errors:
        print(f"[ERROR] {err}")

    if errors:
        return 1

    print(f"Flyway audit passed: {len(versions)} migrations (V{versions[0]}..V{versions[-1]}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
