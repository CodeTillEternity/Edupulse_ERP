package com.erp.enterprise.ops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "fee_installment_plans")
@Getter
@Setter
@NoArgsConstructor
public class FeeInstallmentPlan extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_fee_id", nullable = false)
    private Long studentFeeId;

    @Column(name = "installment_number", nullable = false)
    private Integer installmentNumber;

    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal amount;

    @Column(name = "late_fine", nullable = false, precision = 12, scale = 2)
    private BigDecimal lateFine = BigDecimal.ZERO;

    @Column(nullable = false, length = 30)
    private String status = "PENDING";
}
