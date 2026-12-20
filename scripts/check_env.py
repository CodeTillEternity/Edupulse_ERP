#!/usr/bin/env python3
"""Pre-flight environment variable validator for EduPulse ERP production."""

from __future__ import annotations

import argparse
import os
import sys
from typing import Mapping

CORE_REQUIRED_VARS = (
    "SPRING_DATASOURCE_URL",
    "DB_USER",
    "DB_PASS",
    "JWT_SECRET",
    "CORS_ALLOWED_ORIGINS",
)

INTEGRATION_VARS = (
    "REDIS_HOST",
    "RAZORPAY_KEY_ID",
    "RAZORPAY_KEY_SECRET",
    "RAZORPAY_WEBHOOK_SECRET",
)


def validate_env(
    env: Mapping[str, str],
    *,
    strict_integrations: bool = False,
) -> tuple[list[str], list[str]]:
    """Return (missing_required, warnings) for the provided environment mapping."""
    missing = [key for key in CORE_REQUIRED_VARS if not env.get(key, "").strip()]
    warnings: list[str] = []

    db_url = env.get("SPRING_DATASOURCE_URL", "")
    if db_url and "sslmode=require" not in db_url:
        warnings.append("SPRING_DATASOURCE_URL does not specify sslmode=require")

    jwt_secret = env.get("JWT_SECRET", "")
    if jwt_secret and len(jwt_secret.strip()) < 32:
        warnings.append("JWT_SECRET should be at least 32 characters (256-bit+)")

    cors_origins = env.get("CORS_ALLOWED_ORIGINS", "")
    if "*" in cors_origins:
        warnings.append("CORS_ALLOWED_ORIGINS should not contain wildcard '*' in production")

    missing_integrations = [key for key in INTEGRATION_VARS if not env.get(key, "").strip()]
    if strict_integrations:
        missing.extend(missing_integrations)
    elif missing_integrations:
        warnings.append("Missing optional integration vars: " + ", ".join(missing_integrations))

    return missing, warnings


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate EduPulse ERP production environment variables.")
    parser.add_argument("--strict", action="store_true", help="Treat integration vars as required")
    args = parser.parse_args()

    missing, warnings = validate_env(os.environ, strict_integrations=args.strict)
    for warn in warnings:
        print(f"[WARN] {warn}")
    for key in missing:
        print(f"[MISSING] {key}")

    if missing:
        print(f"Validation failed: {len(missing)} required variable(s) missing.")
        return 1

    print("Environment validation passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
