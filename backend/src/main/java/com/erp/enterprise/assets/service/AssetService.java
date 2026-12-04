package com.erp.enterprise.assets.service;

import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.assets.entity.AssetMaintenanceLog;
import com.erp.enterprise.assets.entity.InstitutionalAsset;
import com.erp.enterprise.assets.repository.AssetMaintenanceLogRepository;
import com.erp.enterprise.assets.repository.InstitutionalAssetRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class AssetService {

    private final InstitutionalAssetRepository assetRepository;
    private final AssetMaintenanceLogRepository maintenanceRepository;

    public AssetService(InstitutionalAssetRepository assetRepository,
                        AssetMaintenanceLogRepository maintenanceRepository) {
        this.assetRepository = assetRepository;
        this.maintenanceRepository = maintenanceRepository;
    }

    public List<InstitutionalAsset> listAssets() { return assetRepository.findAll(); }

    public InstitutionalAsset registerAsset(InstitutionalAsset asset) {
        if (asset.getCurrentBookValue() == null || asset.getCurrentBookValue().compareTo(BigDecimal.ZERO) == 0) {
            asset.setCurrentBookValue(asset.getPurchaseCost() != null ? asset.getPurchaseCost() : BigDecimal.ZERO);
        }
        return assetRepository.save(asset);
    }

    @Transactional
    public InstitutionalAsset allocateOrTransfer(Long id, String assignedTo, String location) {
        InstitutionalAsset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found: " + id));
        asset.setAssignedTo(assignedTo);
        if (location != null && !location.isBlank()) asset.setLocation(location);
        asset.setLifecycleStatus((assignedTo != null && !assignedTo.isBlank()) ? "ALLOCATED" : "IN_STOCK");
        return assetRepository.save(asset);
    }

    @Transactional
    public InstitutionalAsset applyDepreciation(Long id) {
        InstitutionalAsset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found: " + id));
        BigDecimal rate = asset.getDepreciationRatePct() != null ? asset.getDepreciationRatePct() : new BigDecimal("10.00");
        BigDecimal factor = BigDecimal.ONE.subtract(rate.divide(new BigDecimal("100"), 4, RoundingMode.HALF_UP));
        asset.setCurrentBookValue(asset.getCurrentBookValue().multiply(factor).setScale(2, RoundingMode.HALF_UP).max(BigDecimal.ZERO));
        return assetRepository.save(asset);
    }

    @Transactional
    public InstitutionalAsset auditAndUpdateStatus(Long id, String conditionStatus, String lifecycleStatus) {
        InstitutionalAsset asset = assetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found: " + id));
        if (conditionStatus != null) asset.setConditionStatus(conditionStatus);
        if (lifecycleStatus != null) asset.setLifecycleStatus(lifecycleStatus);
        asset.setLastAuditDate(LocalDate.now());
        return assetRepository.save(asset);
    }

    public List<AssetMaintenanceLog> listMaintenance(Long assetId) {
        return assetId != null ? maintenanceRepository.findByAssetId(assetId) : maintenanceRepository.findAll();
    }

    public AssetMaintenanceLog logMaintenance(AssetMaintenanceLog log) {
        assetRepository.findById(log.getAssetId())
                .orElseThrow(() -> new ResourceNotFoundException("Asset not found: " + log.getAssetId()));
        return maintenanceRepository.save(log);
    }

    public Map<String, Object> getAnalytics() {
        List<InstitutionalAsset> assets = assetRepository.findAll();
        BigDecimal totalBookValue = assets.stream()
                .filter(a -> !"DISPOSED".equalsIgnoreCase(a.getLifecycleStatus()))
                .map(InstitutionalAsset::getCurrentBookValue)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalAssets", assets.size());
        stats.put("allocatedAssets", assets.stream().filter(a -> "ALLOCATED".equalsIgnoreCase(a.getLifecycleStatus())).count());
        stats.put("disposedAssets", assets.stream().filter(a -> "DISPOSED".equalsIgnoreCase(a.getLifecycleStatus())).count());
        stats.put("totalBookValue", totalBookValue);
        return stats;
    }
}
