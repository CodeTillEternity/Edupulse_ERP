package com.erp.enterprise.assets.service;

import com.erp.enterprise.assets.entity.InstitutionalAsset;
import com.erp.enterprise.assets.repository.AssetMaintenanceLogRepository;
import com.erp.enterprise.assets.repository.InstitutionalAssetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AssetServiceTest {

    @Mock private InstitutionalAssetRepository assetRepo;
    @Mock private AssetMaintenanceLogRepository maintenanceRepo;

    private AssetService assetService;

    @BeforeEach
    void setUp() {
        assetService = new AssetService(assetRepo, maintenanceRepo);
    }

    @Test
    void applyDepreciation_ReducesBookValueByConfiguredRate() {
        InstitutionalAsset asset = new InstitutionalAsset();
        asset.setId(4L);
        asset.setCurrentBookValue(new BigDecimal("100000.00"));
        asset.setDepreciationRatePct(new BigDecimal("15.00"));

        when(assetRepo.findById(4L)).thenReturn(Optional.of(asset));
        when(assetRepo.save(any())).thenAnswer(i -> i.getArgument(0));

        InstitutionalAsset updated = assetService.applyDepreciation(4L);
        assertEquals(new BigDecimal("85000.00"), updated.getCurrentBookValue());
    }
}
