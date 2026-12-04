package com.erp.enterprise.examops.service;

import com.erp.enterprise.examops.entity.ExamHallTicket;
import com.erp.enterprise.examops.entity.GraduationAudit;
import com.erp.enterprise.examops.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExamOpsServiceTest {

    @Mock private ExamHallTicketRepository ticketRepo;
    @Mock private ExamInvigilatorRepository invigilatorRepo;
    @Mock private ExamRevaluationRepository revaluationRepo;
    @Mock private GraduationAuditRepository auditRepo;

    private ExamOpsService service;

    @BeforeEach
    void setUp() {
        service = new ExamOpsService(ticketRepo, invigilatorRepo, revaluationRepo, auditRepo);
    }

    @Test
    void issueHallTicket_generatesTicketCodeWhenMissing() {
        when(ticketRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
        ExamHallTicket ticket = new ExamHallTicket();
        ticket.setExamName("End Sem Dec 2026");
        ticket.setStudentId(1L);
        ticket.setStudentName("Riya Verma");
        ticket.setRollNumber("CS2023001");
        ticket.setExamCenter("Main Block");
        ticket.setRoomNumber("A-204");
        ticket.setSeatNumber("S-12");

        ExamHallTicket saved = service.issueHallTicket(ticket);
        assertThat(saved.getTicketCode()).startsWith("HT-");
    }

    @Test
    void runGraduationAudit_checksCreditsCgpaAndHolds() {
        when(auditRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        GraduationAudit eligible = new GraduationAudit();
        eligible.setStudentId(1L);
        eligible.setStudentName("Riya Verma");
        eligible.setProgramName("B.Tech CSE");
        eligible.setRequiredCredits(160);
        eligible.setCompletedCredits(164);
        eligible.setCgpa(new BigDecimal("8.40"));
        eligible.setHasActiveHolds(false);
        assertThat(service.runGraduationAudit(eligible).getEligibilityStatus()).isEqualTo("ELIGIBLE");

        GraduationAudit held = new GraduationAudit();
        held.setStudentId(2L);
        held.setStudentName("Kabir Rao");
        held.setProgramName("B.Tech CSE");
        held.setRequiredCredits(160);
        held.setCompletedCredits(160);
        held.setCgpa(new BigDecimal("7.10"));
        held.setHasActiveHolds(true);
        assertThat(service.runGraduationAudit(held).getEligibilityStatus()).isEqualTo("INELIGIBLE");
    }
}
