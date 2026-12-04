package com.erp.enterprise.securityops.repository;

import com.erp.enterprise.securityops.entity.UserLoginActivity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserLoginActivityRepository extends JpaRepository<UserLoginActivity, Long> {
}
