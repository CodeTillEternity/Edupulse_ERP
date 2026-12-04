package com.erp.enterprise.procurement.controller;

import com.erp.enterprise.procurement.entity.*;
import com.erp.enterprise.procurement.service.ProcurementService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/procurement")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER')")
public class ProcurementController {

    private final ProcurementService procurementService;

    public ProcurementController(ProcurementService procurementService) {
        this.procurementService = procurementService;
    }

    @GetMapping("/vendors")
    public ResponseEntity<List<Vendor>> listVendors() { return ResponseEntity.ok(procurementService.listVendors()); }

    @PostMapping("/vendors")
    public ResponseEntity<Vendor> createVendor(@RequestBody Vendor vendor) {
        return ResponseEntity.status(HttpStatus.CREATED).body(procurementService.createVendor(vendor));
    }

    @GetMapping("/inventory")
    public ResponseEntity<List<InventoryItem>> listInventory() { return ResponseEntity.ok(procurementService.listInventory()); }

    @PostMapping("/inventory")
    public ResponseEntity<InventoryItem> createItem(@RequestBody InventoryItem item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(procurementService.saveItem(item));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<PurchaseOrder>> listOrders() { return ResponseEntity.ok(procurementService.listPurchaseOrders()); }

    @PostMapping("/orders")
    public ResponseEntity<PurchaseOrder> createOrder(@RequestBody PurchaseOrder po, Authentication auth) {
        if (auth != null && (po.getRequestedBy() == null || po.getRequestedBy().isBlank())) {
            po.setRequestedBy(auth.getName());
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(procurementService.createPurchaseOrder(po));
    }

    @PostMapping("/orders/{id}/approve")
    public ResponseEntity<PurchaseOrder> approveOrder(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(procurementService.approveOrder(id, auth != null ? auth.getName() : "admin"));
    }

    @PostMapping("/orders/{id}/receive")
    public ResponseEntity<PurchaseOrder> receiveGoods(@PathVariable Long id) {
        return ResponseEntity.ok(procurementService.receiveGoods(id));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() {
        return ResponseEntity.ok(procurementService.getAnalytics());
    }
}
