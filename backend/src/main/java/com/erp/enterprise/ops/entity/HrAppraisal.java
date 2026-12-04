package com.erp.enterprise.ops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "hr_appraisals")
@Getter
@Setter
@NoArgsConstructor
public class HrAppraisal extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employee_name", nullable = false, length = 150)
    private String employeeName;

    @Column(name = "review_cycle", nullable = false, length = 60)
    private String reviewCycle;

    @Column(nullable = false)
    private Integer rating;

    @Column(name = "reviewer_notes", columnDefinition = "TEXT")
    private String reviewerNotes;

    @Column(name = "reviewed_at", nullable = false)
    private LocalDate reviewedAt = LocalDate.now();
}
