package com.erp.enterprise.examops.controller;

import com.erp.enterprise.examops.entity.*;
import com.erp.enterprise.examops.service.ExamOpsService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/exam-ops")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'ACADEMIC_ADMIN', 'FACULTY')")
public class ExamOpsController {

    private final ExamOpsService service;

    public ExamOpsController(ExamOpsService service) {
        this.service = service;
    }

    @GetMapping("/hall-tickets")
    public ResponseEntity<List<ExamHallTicket>> listTickets() { return ResponseEntity.ok(service.listHallTickets()); }

    @PostMapping("/hall-tickets")
    public ResponseEntity<ExamHallTicket> issueTicket(@RequestBody ExamHallTicket ticket) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.issueHallTicket(ticket));
    }

    @GetMapping("/invigilators")
    public ResponseEntity<List<ExamInvigilator>> listInvigilators() { return ResponseEntity.ok(service.listInvigilators()); }

    @PostMapping("/invigilators")
    public ResponseEntity<ExamInvigilator> assignInvigilator(@RequestBody ExamInvigilator invigilator) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.assignInvigilator(invigilator));
    }

    @GetMapping("/revaluations")
    public ResponseEntity<List<ExamRevaluation>> listRevaluations() { return ResponseEntity.ok(service.listRevaluations()); }

    @PostMapping("/revaluations")
    public ResponseEntity<ExamRevaluation> requestRevaluation(@RequestBody ExamRevaluation reval) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.requestRevaluation(reval));
    }

    @PatchMapping("/revaluations/{id}")
    public ResponseEntity<ExamRevaluation> resolveRevaluation(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Integer revised = body.get("revisedMarks") != null ? Integer.valueOf(body.get("revisedMarks").toString()) : null;
        Integer grace = body.get("graceMarks") != null ? Integer.valueOf(body.get("graceMarks").toString()) : null;
        String status = body.get("status") != null ? body.get("status").toString() : "APPROVED";
        return ResponseEntity.ok(service.resolveRevaluation(id, revised, grace, status));
    }

    @GetMapping("/graduation-audits")
    public ResponseEntity<List<GraduationAudit>> listAudits() { return ResponseEntity.ok(service.listGraduationAudits()); }

    @PostMapping("/graduation-audits")
    public ResponseEntity<GraduationAudit> runAudit(@RequestBody GraduationAudit audit) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.runGraduationAudit(audit));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(service.getAnalytics()); }
}
