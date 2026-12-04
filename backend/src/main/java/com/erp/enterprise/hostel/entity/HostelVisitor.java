package com.erp.enterprise.hostel.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "hostel_visitors")
@Getter
@Setter
@NoArgsConstructor
public class HostelVisitor extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "hostel_id", nullable = false)
    private Long hostelId;

    @Column(name = "visitor_name", nullable = false, length = 150)
    private String visitorName;

    @Column(name = "visitor_phone", length = 30)
    private String visitorPhone;

    @Column(name = "student_name", length = 150)
    private String studentName;

    @Column(length = 255)
    private String purpose;

    @Column(name = "check_in_at", nullable = false)
    private LocalDateTime checkInAt = LocalDateTime.now();

    @Column(name = "check_out_at")
    private LocalDateTime checkOutAt;
}
