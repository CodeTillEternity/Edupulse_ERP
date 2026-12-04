package com.erp.enterprise.securityops.entity;

import com.erp.multitenancy.BaseTenantEntity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "api_access_keys")
@Getter
@Setter
public class ApiAccessKey extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "key_name", nullable = false, length = 120)
    private String keyName;

    @Column(name = "key_prefix", nullable = false, length = 24)
    private String keyPrefix;

    @JsonIgnore
    @Column(name = "key_hash", nullable = false, length = 128)
    private String keyHash;

    @Column(nullable = false)
    private String scopes = "READ_ONLY";

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "expires_at")
    private LocalDateTime expiresAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
