package com.erp.enterprise.examops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "exam_revaluations")
@Getter
@Setter
public class ExamRevaluation extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", nullable = false, length = 150)
    private String studentName;

    @Column(name = "course_code", nullable = false, length = 40)
    private String courseCode;

    @Column(name = "original_marks", nullable = false)
    private Integer originalMarks;

    @Column(name = "revised_marks")
    private Integer revisedMarks;

    @Column(name = "grace_marks", nullable = false)
    private Integer graceMarks = 0;

    private String reason;

    @Column(nullable = false, length = 30)
    private String status = "PENDING";

    @Column(name = "requested_at", nullable = false)
    private LocalDateTime requestedAt = LocalDateTime.now();
}
