package com.erp.enterprise.ops.repository;

import com.erp.enterprise.ops.entity.StudentHold;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentHoldRepository extends JpaRepository<StudentHold, Long> {
    List<StudentHold> findByStudentIdAndIsActiveTrue(Long studentId);
}
