package com.erp.enterprise.alumni.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "alumni_profiles")
@Getter
@Setter
@NoArgsConstructor
public class AlumniProfile extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "graduation_year", nullable = false)
    private Integer graduationYear;

    @Column(name = "program_name", length = 120)
    private String programName;

    @Column(length = 150)
    private String email;

    @Column(length = 30)
    private String phone;

    @Column(name = "current_company", length = 150)
    private String currentCompany;

    @Column(length = 120)
    private String designation;

    @Column(length = 100)
    private String city;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
