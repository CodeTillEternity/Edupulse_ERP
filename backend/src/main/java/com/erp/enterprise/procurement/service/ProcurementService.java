package com.erp.enterprise.procurement.service;

import com.erp.common.exception.BusinessException;
import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.procurement.entity.*;
import com.erp.enterprise.procurement.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ProcurementService {

    private final VendorRepository vendorRepository;
    private final InventoryItemRepository inventoryRepository;
    private final PurchaseOrderRepository poRepository;

    public ProcurementService(VendorRepository vendorRepository,
                              InventoryItemRepository inventoryRepository,
                              PurchaseOrderRepository poRepository) {
        this.vendorRepository = vendorRepository;
        this.inventoryRepository = inventoryRepository;
        this.poRepository = poRepository;
    }

    public List<Vendor> listVendors() { return vendorRepository.findAll(); }
    public Vendor createVendor(Vendor v) { return vendorRepository.save(v); }

    public List<InventoryItem> listInventory() { return inventoryRepository.findAll(); }
    public InventoryItem saveItem(InventoryItem item) {
        item.setUpdatedAt(LocalDateTime.now());
        return inventoryRepository.save(item);
    }

    public List<PurchaseOrder> listPurchaseOrders() { return poRepository.findAll(); }

    @Transactional
    public PurchaseOrder createPurchaseOrder(PurchaseOrder po) {
        vendorRepository.findById(po.getVendorId())
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found: " + po.getVendorId()));
        if (po.getPoNumber() == null || po.getPoNumber().isBlank()) {
            po.setPoNumber("PO-" + System.currentTimeMillis());
        }
        po.setTotalAmount(po.getUnitPrice().multiply(BigDecimal.valueOf(po.getQuantity())));
        if (po.getStatus() == null || po.getStatus().isBlank()) {
            po.setStatus("REQUISITION");
        }
        return poRepository.save(po);
    }

    @Transactional
    public PurchaseOrder approveOrder(Long id, String approver) {
        PurchaseOrder po = poRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PO not found: " + id));
        po.setStatus("APPROVED");
        po.setApprovedBy(approver);
        return poRepository.save(po);
    }

    @Transactional
    public PurchaseOrder receiveGoods(Long id) {
        PurchaseOrder po = poRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PO not found: " + id));
        if ("RECEIVED".equals(po.getStatus())) {
            throw new BusinessException("Goods already received for PO " + po.getPoNumber());
        }
        po.setStatus("RECEIVED");
        po.setReceivedAt(LocalDateTime.now());
        PurchaseOrder saved = poRepository.save(po);

        if (po.getItemId() != null) {
            inventoryRepository.findById(po.getItemId()).ifPresent(item -> {
                item.setQuantityOnHand(item.getQuantityOnHand() + po.getQuantity());
                item.setUpdatedAt(LocalDateTime.now());
                inventoryRepository.save(item);
            });
        }
        return saved;
    }

    public Map<String, Object> getAnalytics() {
        List<InventoryItem> items = inventoryRepository.findAll();
        long lowStock = items.stream().filter(i -> i.getQuantityOnHand() <= i.getReorderLevel()).count();
        List<PurchaseOrder> orders = poRepository.findAll();
        BigDecimal totalSpend = orders.stream()
                .filter(o -> "RECEIVED".equals(o.getStatus()) || "APPROVED".equals(o.getStatus()))
                .map(PurchaseOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("totalVendors", vendorRepository.count());
        map.put("totalSkus", items.size());
        map.put("lowStockItems", lowStock);
        map.put("totalPurchaseOrders", orders.size());
        map.put("approvedSpend", totalSpend);
        return map;
    }
}
