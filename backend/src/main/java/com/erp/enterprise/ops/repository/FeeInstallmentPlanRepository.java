package com.erp.enterprise.ops.repository;

import com.erp.enterprise.ops.entity.FeeInstallmentPlan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeeInstallmentPlanRepository extends JpaRepository<FeeInstallmentPlan, Long> {
    List<FeeInstallmentPlan> findByStudentFeeIdOrderByInstallmentNumberAsc(Long studentFeeId);
}
