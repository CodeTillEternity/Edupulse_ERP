-- V30: Optimistic locking version columns & composite tenant indexes

ALTER TABLE student_fee
    ADD COLUMN IF NOT EXISTS version BIGINT NOT NULL DEFAULT 0;

ALTER TABLE finance_payment
    ADD COLUMN IF NOT EXISTS version BIGINT NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_student_fee_tenant_student
    ON student_fee (tenant_id, student_id);

CREATE INDEX IF NOT EXISTS idx_finance_payment_tenant_student
    ON finance_payment (tenant_id, student_id);

CREATE INDEX IF NOT EXISTS idx_student_attendance_tenant_date
    ON student_attendance_record (tenant_id, attendance_date);
