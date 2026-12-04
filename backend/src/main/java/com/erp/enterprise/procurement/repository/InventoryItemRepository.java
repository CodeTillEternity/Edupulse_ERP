package com.erp.enterprise.procurement.repository;

import com.erp.enterprise.procurement.entity.InventoryItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryItemRepository extends JpaRepository<InventoryItem, Long> {}
