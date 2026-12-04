package com.erp.enterprise.hostel.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "hostel_allocations")
@Getter
@Setter
@NoArgsConstructor
public class HostelAllocation extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_id", nullable = false)
    private Long roomId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "student_name", length = 150)
    private String studentName;

    @Column(name = "bed_number", length = 20)
    private String bedNumber;

    @Column(name = "mess_plan", length = 60)
    private String messPlan = "STANDARD_VEG";

    @Column(name = "monthly_mess_fee", nullable = false, precision = 12, scale = 2)
    private BigDecimal monthlyMessFee = BigDecimal.ZERO;

    @Column(name = "check_in_date", nullable = false)
    private LocalDate checkInDate = LocalDate.now();

    @Column(name = "check_out_date")
    private LocalDate checkOutDate;

    @Column(nullable = false, length = 30)
    private String status = "ACTIVE";
}
