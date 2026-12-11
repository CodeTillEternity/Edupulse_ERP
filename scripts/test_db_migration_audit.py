#!/usr/bin/env python3
"""Unit tests for db_migration_audit.py."""

from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

import db_migration_audit as dma


class TestDbMigrationAudit(unittest.TestCase):
    def test_valid_sequence(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "V1__init.sql").write_text("-- 1", encoding="utf-8")
            (root / "V2__add_users.sql").write_text("-- 2", encoding="utf-8")
            versions, errors = dma.audit_migrations(root)

        self.assertEqual(versions, [1, 2])
        self.assertEqual(errors, [])

    def test_detects_gap_and_duplicate(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "V1__init.sql").write_text("-- 1", encoding="utf-8")
            (root / "V1__dup.sql").write_text("-- dup", encoding="utf-8")
            (root / "V3__gap.sql").write_text("-- 3", encoding="utf-8")
            _, errors = dma.audit_migrations(root)

        self.assertTrue(any("Duplicate migration version V1" in e for e in errors))
        self.assertTrue(any("expected V2, found V3" in e for e in errors))


if __name__ == "__main__":
    unittest.main()
