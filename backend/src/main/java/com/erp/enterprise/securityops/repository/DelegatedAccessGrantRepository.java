package com.erp.enterprise.securityops.repository;

import com.erp.enterprise.securityops.entity.DelegatedAccessGrant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DelegatedAccessGrantRepository extends JpaRepository<DelegatedAccessGrant, Long> {
}
