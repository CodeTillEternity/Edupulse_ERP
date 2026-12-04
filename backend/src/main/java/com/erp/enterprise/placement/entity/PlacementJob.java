package com.erp.enterprise.placement.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "placement_jobs")
@Getter
@Setter
@NoArgsConstructor
public class PlacementJob extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "company_id", nullable = false)
    private Long companyId;

    @Column(name = "role_title", nullable = false, length = 150)
    private String roleTitle;

    @Column(name = "job_type", nullable = false, length = 30)
    private String jobType = "FULL_TIME";

    @Column(name = "ctc_lpa", nullable = false, precision = 8, scale = 2)
    private BigDecimal ctcLpa = BigDecimal.ZERO;

    @Column(name = "min_cgpa", nullable = false, precision = 4, scale = 2)
    private BigDecimal minCgpa = BigDecimal.ZERO;

    @Column(name = "drive_date")
    private LocalDate driveDate;

    @Column(length = 120)
    private String location;

    @Column(nullable = false, length = 30)
    private String status = "OPEN";
}
