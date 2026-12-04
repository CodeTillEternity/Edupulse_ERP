package com.erp.enterprise.placement.repository;

import com.erp.enterprise.placement.entity.PlacementApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PlacementApplicationRepository extends JpaRepository<PlacementApplication, Long> {
    List<PlacementApplication> findByJobId(Long jobId);
}
