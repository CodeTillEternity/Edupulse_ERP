package com.erp.enterprise.examops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "graduation_audits")
@Getter
@Setter
public class GraduationAudit extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", nullable = false, length = 150)
    private String studentName;

    @Column(name = "program_name", nullable = false, length = 120)
    private String programName;

    @Column(name = "required_credits", nullable = false)
    private Integer requiredCredits = 160;

    @Column(name = "completed_credits", nullable = false)
    private Integer completedCredits;

    @Column(nullable = false, precision = 4, scale = 2)
    private BigDecimal cgpa;

    @Column(name = "has_active_holds", nullable = false)
    private Boolean hasActiveHolds = false;

    @Column(name = "eligibility_status", nullable = false, length = 30)
    private String eligibilityStatus = "PENDING";

    @Column(name = "audited_at", nullable = false)
    private LocalDateTime auditedAt = LocalDateTime.now();
}
