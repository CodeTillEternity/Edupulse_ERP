package com.erp.enterprise.research.service;

import com.erp.common.exception.BusinessException;
import com.erp.enterprise.research.entity.ResearchProject;
import com.erp.enterprise.research.repository.ResearchOutputRepository;
import com.erp.enterprise.research.repository.ResearchProjectRepository;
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
class ResearchServiceTest {

    @Mock private ResearchProjectRepository projectRepo;
    @Mock private ResearchOutputRepository outputRepo;

    private ResearchService service;

    @BeforeEach
    void setUp() { service = new ResearchService(projectRepo, outputRepo); }

    @Test
    void updateGrantStatus_EnforcesSanctionedBudgetLimit() {
        ResearchProject p = new ResearchProject();
        p.setId(2L);
        p.setGrantAmount(new BigDecimal("500000.00"));
        p.setUtilizedAmount(new BigDecimal("400000.00"));

        when(projectRepo.findById(2L)).thenReturn(Optional.of(p));
        when(projectRepo.save(any())).thenAnswer(i -> i.getArgument(0));

        ResearchProject ok = service.updateGrantStatus(2L, "ACTIVE", new BigDecimal("50000.00"));
        assertEquals(new BigDecimal("450000.00"), ok.getUtilizedAmount());

        assertThrows(BusinessException.class, () -> service.updateGrantStatus(2L, null, new BigDecimal("100000.00")));
    }
}
