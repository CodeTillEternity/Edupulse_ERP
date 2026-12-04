package com.erp.enterprise.procurement.service;

import com.erp.enterprise.procurement.entity.*;
import com.erp.enterprise.procurement.repository.*;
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
class ProcurementServiceTest {

    @Mock private VendorRepository vendorRepo;
    @Mock private InventoryItemRepository itemRepo;
    @Mock private PurchaseOrderRepository poRepo;

    private ProcurementService service;

    @BeforeEach
    void setUp() {
        service = new ProcurementService(vendorRepo, itemRepo, poRepo);
    }

    @Test
    void receiveGoods_UpdatesPoAndIncrementsInventoryStock() {
        InventoryItem item = new InventoryItem();
        item.setId(7L);
        item.setQuantityOnHand(10);

        PurchaseOrder po = new PurchaseOrder();
        po.setId(3L);
        po.setPoNumber("PO-100");
        po.setItemId(7L);
        po.setQuantity(25);
        po.setUnitPrice(new BigDecimal("100.00"));
        po.setTotalAmount(new BigDecimal("2500.00"));
        po.setStatus("APPROVED");

        when(poRepo.findById(3L)).thenReturn(Optional.of(po));
        when(poRepo.save(any())).thenAnswer(i -> i.getArgument(0));
        when(itemRepo.findById(7L)).thenReturn(Optional.of(item));

        PurchaseOrder received = service.receiveGoods(3L);
        assertEquals("RECEIVED", received.getStatus());
        assertEquals(35, item.getQuantityOnHand());
    }
}
