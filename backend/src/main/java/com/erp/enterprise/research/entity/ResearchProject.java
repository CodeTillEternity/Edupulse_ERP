package com.erp.enterprise.research.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "research_projects")
@Getter
@Setter
@NoArgsConstructor
public class ResearchProject extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "principal_investigator", nullable = false, length = 150)
    private String principalInvestigator;

    @Column(name = "department_name", length = 120)
    private String departmentName;

    @Column(name = "funding_agency", length = 150)
    private String fundingAgency;

    @Column(name = "grant_amount", nullable = false, precision = 14, scale = 2)
    private BigDecimal grantAmount = BigDecimal.ZERO;

    @Column(name = "utilized_amount", nullable = false, precision = 14, scale = 2)
    private BigDecimal utilizedAmount = BigDecimal.ZERO;

    @Column(nullable = false, length = 30)
    private String status = "PROPOSED";

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
