package com.erp.enterprise.hostel.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "hostels")
@Getter
@Setter
@NoArgsConstructor
public class Hostel extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 40)
    private String code;

    @Column(name = "hostel_type", nullable = false, length = 30)
    private String hostelType = "CO_ED";

    @Column(name = "warden_name", length = 150)
    private String wardenName;

    @Column(name = "warden_phone", length = 30)
    private String wardenPhone;

    @Column(name = "total_capacity", nullable = false)
    private Integer totalCapacity = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
