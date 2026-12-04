package com.erp.enterprise.ops.repository;

import com.erp.enterprise.ops.entity.StudentHealthRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentHealthRecordRepository extends JpaRepository<StudentHealthRecord, Long> {
    Optional<StudentHealthRecord> findByStudentId(Long studentId);
}
