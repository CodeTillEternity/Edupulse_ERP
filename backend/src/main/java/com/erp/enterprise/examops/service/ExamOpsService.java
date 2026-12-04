package com.erp.enterprise.examops.service;

import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.examops.entity.*;
import com.erp.enterprise.examops.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class ExamOpsService {

    private final ExamHallTicketRepository ticketRepo;
    private final ExamInvigilatorRepository invigilatorRepo;
    private final ExamRevaluationRepository revaluationRepo;
    private final GraduationAuditRepository auditRepo;

    public ExamOpsService(ExamHallTicketRepository ticketRepo,
                          ExamInvigilatorRepository invigilatorRepo,
                          ExamRevaluationRepository revaluationRepo,
                          GraduationAuditRepository auditRepo) {
        this.ticketRepo = ticketRepo;
        this.invigilatorRepo = invigilatorRepo;
        this.revaluationRepo = revaluationRepo;
        this.auditRepo = auditRepo;
    }

    public List<ExamHallTicket> listHallTickets() { return ticketRepo.findAll(); }

    public ExamHallTicket issueHallTicket(ExamHallTicket ticket) {
        if (ticket.getTicketCode() == null || ticket.getTicketCode().isBlank()) {
            ticket.setTicketCode("HT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        return ticketRepo.save(ticket);
    }

    public List<ExamInvigilator> listInvigilators() { return invigilatorRepo.findAll(); }

    public ExamInvigilator assignInvigilator(ExamInvigilator invigilator) {
        return invigilatorRepo.save(invigilator);
    }

    public List<ExamRevaluation> listRevaluations() { return revaluationRepo.findAll(); }

    public ExamRevaluation requestRevaluation(ExamRevaluation reval) {
        return revaluationRepo.save(reval);
    }

    @Transactional
    public ExamRevaluation resolveRevaluation(Long id, Integer revisedMarks, Integer graceMarks, String status) {
        ExamRevaluation reval = revaluationRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Revaluation request not found: " + id));
        if (revisedMarks != null) reval.setRevisedMarks(revisedMarks);
        if (graceMarks != null) reval.setGraceMarks(graceMarks);
        reval.setStatus(status != null && !status.isBlank() ? status.toUpperCase() : "APPROVED");
        return revaluationRepo.save(reval);
    }

    public List<GraduationAudit> listGraduationAudits() { return auditRepo.findAll(); }

    @Transactional
    public GraduationAudit runGraduationAudit(GraduationAudit audit) {
        boolean noHolds = !Boolean.TRUE.equals(audit.getHasActiveHolds());
        boolean enoughCredits = audit.getCompletedCredits() != null
                && audit.getRequiredCredits() != null
                && audit.getCompletedCredits() >= audit.getRequiredCredits();
        boolean minCgpa = audit.getCgpa() != null && audit.getCgpa().compareTo(new BigDecimal("5.00")) >= 0;

        audit.setEligibilityStatus(noHolds && enoughCredits && minCgpa ? "ELIGIBLE" : "INELIGIBLE");
        return auditRepo.save(audit);
    }

    public Map<String, Object> getAnalytics() {
        long eligibleCount = auditRepo.findAll().stream()
                .filter(a -> "ELIGIBLE".equalsIgnoreCase(a.getEligibilityStatus()))
                .count();
        long pendingRevals = revaluationRepo.findAll().stream()
                .filter(r -> "PENDING".equalsIgnoreCase(r.getStatus()))
                .count();
        return Map.of(
                "hallTicketsIssued", ticketRepo.count(),
                "invigilatorsAssigned", invigilatorRepo.count(),
                "pendingRevaluations", pendingRevals,
                "eligibleGraduates", eligibleCount
        );
    }
}
