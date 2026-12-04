package com.erp.enterprise.assets.controller;

import com.erp.enterprise.assets.entity.AssetMaintenanceLog;
import com.erp.enterprise.assets.entity.InstitutionalAsset;
import com.erp.enterprise.assets.service.AssetService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/assets")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER')")
public class AssetController {

    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    @GetMapping
    public ResponseEntity<List<InstitutionalAsset>> listAssets() { return ResponseEntity.ok(assetService.listAssets()); }

    @PostMapping
    public ResponseEntity<InstitutionalAsset> registerAsset(@RequestBody InstitutionalAsset asset) {
        return ResponseEntity.status(HttpStatus.CREATED).body(assetService.registerAsset(asset));
    }

    @PostMapping("/{id}/allocate")
    public ResponseEntity<InstitutionalAsset> allocate(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(assetService.allocateOrTransfer(id, body.get("assignedTo"), body.get("location")));
    }

    @PostMapping("/{id}/depreciate")
    public ResponseEntity<InstitutionalAsset> depreciate(@PathVariable Long id) {
        return ResponseEntity.ok(assetService.applyDepreciation(id));
    }

    @PostMapping("/{id}/audit")
    public ResponseEntity<InstitutionalAsset> audit(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(assetService.auditAndUpdateStatus(id, body.get("conditionStatus"), body.get("lifecycleStatus")));
    }

    @GetMapping("/maintenance")
    public ResponseEntity<List<AssetMaintenanceLog>> listMaintenance(@RequestParam(required = false) Long assetId) {
        return ResponseEntity.ok(assetService.listMaintenance(assetId));
    }

    @PostMapping("/maintenance")
    public ResponseEntity<AssetMaintenanceLog> logMaintenance(@RequestBody AssetMaintenanceLog log) {
        return ResponseEntity.status(HttpStatus.CREATED).body(assetService.logMaintenance(log));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(assetService.getAnalytics()); }
}
