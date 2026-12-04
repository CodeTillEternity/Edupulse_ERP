package com.erp.enterprise.ops.service;

import com.erp.enterprise.ops.entity.FeeInstallmentPlan;
import com.erp.enterprise.ops.entity.StudentHold;
import com.erp.enterprise.ops.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InstitutionalOpsServiceTest {

    @Mock private OrgGovernanceBodyRepository govRepo;
    @Mock private StudentHoldRepository holdRepo;
    @Mock private StudentHealthRecordRepository healthRepo;
    @Mock private ExamQuestionRepository questionRepo;
    @Mock private FeeInstallmentPlanRepository installmentRepo;
    @Mock private HrJobOpeningRepository jobRepo;
    @Mock private HrAppraisalRepository appraisalRepo;

    private InstitutionalOpsService service;

    @BeforeEach
    void setUp() {
        service = new InstitutionalOpsService(govRepo, holdRepo, healthRepo, questionRepo, installmentRepo, jobRepo, appraisalRepo);
    }

    @Test
    void generateInstallments_SplitsAmountEvenlyWithRemainderOnFinal() {
        when(installmentRepo.save(any())).thenAnswer(i -> i.getArgument(0));
        List<FeeInstallmentPlan> plans = service.generateInstallments(10L, new BigDecimal("10000.00"), 3, LocalDate.of(2026, 7, 1));
        assertEquals(3, plans.size());
        assertEquals(new BigDecimal("3333.33"), plans.get(0).getAmount());
        assertEquals(new BigDecimal("3333.34"), plans.get(2).getAmount());
    }

    @Test
    void releaseHold_MarksInactiveWithTimestamp() {
        StudentHold hold = new StudentHold();
        hold.setId(8L);
        hold.setIsActive(true);
        when(holdRepo.findById(8L)).thenReturn(Optional.of(hold));
        when(holdRepo.save(any())).thenAnswer(i -> i.getArgument(0));

        StudentHold released = service.releaseHold(8L);
        assertFalse(released.getIsActive());
        assertNotNull(released.getReleasedAt());
    }
}
