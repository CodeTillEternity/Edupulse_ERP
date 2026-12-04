package com.erp.enterprise.assets.repository;

import com.erp.enterprise.assets.entity.AssetMaintenanceLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssetMaintenanceLogRepository extends JpaRepository<AssetMaintenanceLog, Long> {
    List<AssetMaintenanceLog> findByAssetId(Long assetId);
}
