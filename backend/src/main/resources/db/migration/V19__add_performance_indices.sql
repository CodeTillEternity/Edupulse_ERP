-- flyway:non-transactional
-- Migration V19: Add PostgreSQL B-Tree performance indices for multi-tenant queries

-- 1. Subdomain & tenant lookup on tenant_branding
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_tenant_branding_custom_subdomain
    ON tenant_branding (custom_subdomain);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_tenant_branding_tenant_id
    ON tenant_branding (tenant_id);

-- 2. Composite indices on (student_id, status) for student portal & dashboard queries
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_student_fee_student_status
    ON student_fee (student_id, status);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_student_attendance_student_status
    ON student_attendance_record (student_id, status);
