package com.erp.enterprise.assets.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "institutional_assets")
@Getter
@Setter
@NoArgsConstructor
public class InstitutionalAsset extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "asset_tag", nullable = false, length = 60)
    private String assetTag;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(length = 120)
    private String location;

    @Column(name = "assigned_to", length = 150)
    private String assignedTo;

    @Column(name = "purchase_date")
    private LocalDate purchaseDate;

    @Column(name = "purchase_cost", nullable = false, precision = 12, scale = 2)
    private BigDecimal purchaseCost = BigDecimal.ZERO;

    @Column(name = "depreciation_rate_pct", nullable = false, precision = 5, scale = 2)
    private BigDecimal depreciationRatePct = new BigDecimal("10.00");

    @Column(name = "current_book_value", nullable = false, precision = 12, scale = 2)
    private BigDecimal currentBookValue = BigDecimal.ZERO;

    @Column(name = "condition_status", nullable = false, length = 30)
    private String conditionStatus = "GOOD";

    @Column(name = "lifecycle_status", nullable = false, length = 30)
    private String lifecycleStatus = "IN_STOCK";

    @Column(name = "last_audit_date")
    private LocalDate lastAuditDate;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
