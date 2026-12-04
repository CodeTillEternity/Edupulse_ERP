package com.erp.enterprise.alumni.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "alumni_donations")
@Getter
@Setter
@NoArgsConstructor
public class AlumniDonation extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "alumni_id")
    private Long alumniId;

    @Column(name = "donor_name", nullable = false, length = 150)
    private String donorName;

    @Column(name = "campaign_name", nullable = false, length = 150)
    private String campaignName;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal amount;

    @Column(name = "donated_at", nullable = false)
    private LocalDate donatedAt = LocalDate.now();
}
