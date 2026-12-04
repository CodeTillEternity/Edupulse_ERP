package com.erp.enterprise.securityops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "delegated_access_grants")
@Getter
@Setter
public class DelegatedAccessGrant extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "grantor_username", nullable = false, length = 120)
    private String grantorUsername;

    @Column(name = "delegate_username", nullable = false, length = 120)
    private String delegateUsername;

    @Column(name = "delegated_role", nullable = false, length = 60)
    private String delegatedRole;

    private String reason;

    @Column(name = "valid_until", nullable = false)
    private LocalDateTime validUntil;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
