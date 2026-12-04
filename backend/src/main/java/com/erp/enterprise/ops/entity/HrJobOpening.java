package com.erp.enterprise.ops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "hr_job_openings")
@Getter
@Setter
@NoArgsConstructor
public class HrJobOpening extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(name = "department_name", length = 120)
    private String departmentName;

    @Column(name = "employment_type", nullable = false, length = 40)
    private String employmentType = "FULL_TIME";

    @Column(name = "openings_count", nullable = false)
    private Integer openingsCount = 1;

    @Column(nullable = false, length = 30)
    private String status = "OPEN";

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
