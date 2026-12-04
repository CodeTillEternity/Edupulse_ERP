package com.erp.enterprise.placement.service;

import com.erp.common.exception.BusinessException;
import com.erp.enterprise.placement.entity.PlacementApplication;
import com.erp.enterprise.placement.entity.PlacementJob;
import com.erp.enterprise.placement.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PlacementServiceTest {

    @Mock private PlacementCompanyRepository companyRepo;
    @Mock private PlacementJobRepository jobRepo;
    @Mock private PlacementApplicationRepository appRepo;

    private PlacementService service;

    @BeforeEach
    void setUp() { service = new PlacementService(companyRepo, jobRepo, appRepo); }

    @Test
    void applyForJob_EnforcesMinimumCgpaEligibility() {
        PlacementJob job = new PlacementJob();
        job.setId(9L);
        job.setRoleTitle("Software Engineer");
        job.setMinCgpa(new BigDecimal("7.50"));
        job.setStatus("OPEN");

        when(jobRepo.findById(9L)).thenReturn(Optional.of(job));
        when(appRepo.save(any())).thenAnswer(i -> i.getArgument(0));

        PlacementApplication lowCgpa = new PlacementApplication();
        lowCgpa.setJobId(9L);
        lowCgpa.setStudentCgpa(new BigDecimal("6.80"));
        assertThrows(BusinessException.class, () -> service.applyForJob(lowCgpa));

        PlacementApplication ok = new PlacementApplication();
        ok.setJobId(9L);
        ok.setStudentCgpa(new BigDecimal("8.20"));
        assertEquals("APPLIED", service.applyForJob(ok).getStatus());
    }
}
