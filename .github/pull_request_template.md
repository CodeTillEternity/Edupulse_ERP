## Summary
<!-- Briefly describe what this PR changes and why. -->

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Security / multi-tenancy hardening
- [ ] Database migration (`V*__*.sql`)
- [ ] Documentation / CI / config

## Security & Multi-Tenancy Checklist
- [ ] No secrets, API keys, passwords, or `.env` values are committed.
- [ ] Any new/modified endpoints enforce authentication (`@PreAuthorize` / `SecurityConfig`) and tenant isolation (`tenant_id` / RLS).
- [ ] Public endpoints (if any) are rate-limited and do not expose PII or cross-tenant data.
- [ ] Input validation is enforced on both frontend and backend.
- [ ] If adding a DB table, PostgreSQL Row-Level Security (`ENABLE` + `FORCE ROW LEVEL SECURITY`) is included.

## Testing Done
<!-- List the exact commands/tests you ran locally and confirm they passed. -->
- [ ] Frontend: `npm run lint`, `npx tsc -b`, `npm test`, `npm run build`
- [ ] Backend: `mvn test`
