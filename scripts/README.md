# EduPulse ERP Python Utility Scripts

Zero-dependency Python 3 operational utilities for local verification and pre-flight checks.

## Scripts

- `edupulse_health_check.py`: Checks backend `/actuator/health` and frontend availability (supports `--timeout`, `--retries`, `--json`).
- `check_env.py`: Validates required production environment variables (`SPRING_DATASOURCE_URL`, `DB_USER`, `DB_PASS`, `JWT_SECRET`, `CORS_ALLOWED_ORIGINS`) and optional integrations (`--strict`).
- `db_migration_audit.py`: Audits Flyway SQL migrations in `backend/src/main/resources/db/migration` for filename format, duplicates, and version sequence gaps.

## Running Tests

```bash
python -m unittest discover -s scripts
```

## Production Pre-Flight

```bash
python scripts/check_env.py --strict
python scripts/db_migration_audit.py
docker compose -f docker-compose.prod.yml up -d --build
python scripts/edupulse_health_check.py --retries 3 --json
```
