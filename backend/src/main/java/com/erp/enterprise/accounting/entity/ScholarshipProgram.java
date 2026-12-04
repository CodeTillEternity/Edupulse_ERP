package com.erp.enterprise.accounting.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "scholarship_programs")
@Getter
@Setter
public class ScholarshipProgram extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 40)
    private String code;

    @Column(name = "discount_type", nullable = false, length = 20)
    private String discountType = "PERCENTAGE";

    @Column(name = "discount_value", nullable = false, precision = 12, scale = 2)
    private BigDecimal discountValue;

    @Column(name = "eligibility_criteria")
    private String eligibilityCriteria;

    @Column(name = "max_awards", nullable = false)
    private Integer maxAwards = 50;

    @Column(name = "awarded_count", nullable = false)
    private Integer awardedCount = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
