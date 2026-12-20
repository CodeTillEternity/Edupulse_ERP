#!/usr/bin/env python3
"""Unit tests for check_env.py."""

from __future__ import annotations

import unittest

import check_env as ce


class TestCheckEnv(unittest.TestCase):
    def test_valid_core_env_without_strict(self) -> None:
        env = {
            "SPRING_DATASOURCE_URL": "jdbc:postgresql://db.example.com:5432/edupulse?sslmode=require",
            "DB_USER": "edupulse",
            "DB_PASS": "secret",
            "JWT_SECRET": "a" * 40,
            "CORS_ALLOWED_ORIGINS": "https://app.edupulse.example",
        }
        missing, warnings = ce.validate_env(env)
        self.assertEqual(missing, [])
        self.assertEqual(len(warnings), 1)
        self.assertIn("Missing optional integration vars", warnings[0])

    def test_missing_core_and_ssl_warning(self) -> None:
        env = {
            "SPRING_DATASOURCE_URL": "jdbc:postgresql://db.example.com:5432/edupulse",
            "JWT_SECRET": "short",
        }
        missing, warnings = ce.validate_env(env, strict_integrations=True)
        self.assertIn("DB_USER", missing)
        self.assertIn("REDIS_HOST", missing)
        self.assertTrue(any("sslmode=require" in w for w in warnings))
        self.assertTrue(any("32 characters" in w for w in warnings))

    def test_wildcard_cors_warning(self) -> None:
        env = {
            "SPRING_DATASOURCE_URL": "jdbc:postgresql://db.example.com:5432/edupulse?sslmode=require",
            "DB_USER": "edupulse",
            "DB_PASS": "secret",
            "JWT_SECRET": "a" * 40,
            "CORS_ALLOWED_ORIGINS": "*",
        }
        missing, warnings = ce.validate_env(env)
        self.assertEqual(missing, [])
        self.assertTrue(any("wildcard '*'" in w for w in warnings))


if __name__ == "__main__":
    unittest.main()
