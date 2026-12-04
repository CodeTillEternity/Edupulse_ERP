package com.erp.enterprise.examops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "exam_invigilators")
@Getter
@Setter
public class ExamInvigilator extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "exam_name", nullable = false, length = 150)
    private String examName;

    @Column(name = "faculty_name", nullable = false, length = 150)
    private String facultyName;

    @Column(name = "room_number", nullable = false, length = 40)
    private String roomNumber;

    @Column(name = "exam_date", nullable = false)
    private LocalDate examDate = LocalDate.now();

    @Column(name = "session_slot", nullable = false, length = 40)
    private String sessionSlot = "MORNING";

    @Column(nullable = false, length = 30)
    private String status = "ASSIGNED";
}
