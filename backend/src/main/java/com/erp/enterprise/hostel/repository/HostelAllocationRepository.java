package com.erp.enterprise.hostel.repository;

import com.erp.enterprise.hostel.entity.HostelAllocation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HostelAllocationRepository extends JpaRepository<HostelAllocation, Long> {
    List<HostelAllocation> findByStatus(String status);
}
