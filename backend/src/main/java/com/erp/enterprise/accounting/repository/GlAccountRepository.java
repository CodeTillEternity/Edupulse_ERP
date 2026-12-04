package com.erp.enterprise.accounting.repository;

import com.erp.enterprise.accounting.entity.GlAccount;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GlAccountRepository extends JpaRepository<GlAccount, Long> {
}
