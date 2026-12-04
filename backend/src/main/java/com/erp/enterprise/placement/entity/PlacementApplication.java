package com.erp.enterprise.placement.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "placement_applications")
@Getter
@Setter
@NoArgsConstructor
public class PlacementApplication extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "job_id", nullable = false)
    private Long jobId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", nullable = false, length = 150)
    private String studentName;

    @Column(name = "student_cgpa", precision = 4, scale = 2)
    private BigDecimal studentCgpa;

    @Column(name = "resume_url", length = 500)
    private String resumeUrl;

    @Column(name = "interview_at")
    private LocalDateTime interviewAt;

    @Column(nullable = false, length = 30)
    private String status = "APPLIED";

    @Column(name = "offered_ctc_lpa", precision = 8, scale = 2)
    private BigDecimal offeredCtcLpa;

    @Column(name = "applied_at", nullable = false, updatable = false)
    private LocalDateTime appliedAt = LocalDateTime.now();
}
