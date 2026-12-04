package com.erp.enterprise.accounting.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_scholarship_awards")
@Getter
@Setter
public class StudentScholarshipAward extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "scholarship_id", nullable = false)
    private Long scholarshipId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", nullable = false, length = 150)
    private String studentName;

    @Column(name = "awarded_amount", nullable = false, precision = 12, scale = 2)
    private BigDecimal awardedAmount;

    @Column(name = "academic_year", nullable = false, length = 20)
    private String academicYear;

    @Column(nullable = false, length = 30)
    private String status = "APPROVED";

    @Column(name = "awarded_at", nullable = false)
    private LocalDateTime awardedAt = LocalDateTime.now();
}
