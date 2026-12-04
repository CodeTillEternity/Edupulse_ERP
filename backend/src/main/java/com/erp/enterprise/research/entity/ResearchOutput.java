package com.erp.enterprise.research.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "research_outputs")
@Getter
@Setter
@NoArgsConstructor
public class ResearchOutput extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "output_type", nullable = false, length = 30)
    private String outputType = "PUBLICATION";

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, length = 255)
    private String authors;

    @Column(name = "venue_or_patent_no", length = 200)
    private String venueOrPatentNo;

    @Column(name = "published_year")
    private Integer publishedYear;

    @Column(name = "doi_or_ref", length = 150)
    private String doiOrRef;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
