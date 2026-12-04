package com.erp.enterprise.securityops.repository;

import com.erp.enterprise.securityops.entity.ApiAccessKey;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApiAccessKeyRepository extends JpaRepository<ApiAccessKey, Long> {
}
