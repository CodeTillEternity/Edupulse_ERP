package com.erp.enterprise.accounting.repository;

import com.erp.enterprise.accounting.entity.DepartmentBudget;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentBudgetRepository extends JpaRepository<DepartmentBudget, Long> {
}
