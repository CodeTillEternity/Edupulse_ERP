package com.erp.enterprise.ops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "org_governance_bodies")
@Getter
@Setter
@NoArgsConstructor
public class OrgGovernanceBody extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "body_type", nullable = false, length = 40)
    private String bodyType = "COMMITTEE";

    @Column(length = 150)
    private String chairperson;

    @Column(name = "member_count", nullable = false)
    private Integer memberCount = 0;

    @Column(name = "policy_summary", columnDefinition = "TEXT")
    private String policySummary;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
