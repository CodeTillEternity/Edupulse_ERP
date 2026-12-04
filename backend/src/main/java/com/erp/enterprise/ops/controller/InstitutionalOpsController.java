package com.erp.enterprise.ops.controller;

import com.erp.enterprise.ops.entity.*;
import com.erp.enterprise.ops.service.InstitutionalOpsService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/ops")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY', 'FINANCE', 'HR_MANAGER')")
public class InstitutionalOpsController {

    private final InstitutionalOpsService service;

    public InstitutionalOpsController(InstitutionalOpsService service) {
        this.service = service;
    }

    @GetMapping("/governance")
    public ResponseEntity<List<OrgGovernanceBody>> listGovernance() { return ResponseEntity.ok(service.listGovernanceBodies()); }

    @PostMapping("/governance")
    public ResponseEntity<OrgGovernanceBody> saveGovernance(@RequestBody OrgGovernanceBody body) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveGovernanceBody(body));
    }

    @GetMapping("/holds")
    public ResponseEntity<List<StudentHold>> listHolds(@RequestParam(required = false) Long studentId) {
        return ResponseEntity.ok(service.listHolds(studentId));
    }

    @PostMapping("/holds")
    public ResponseEntity<StudentHold> placeHold(@RequestBody StudentHold hold) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.placeHold(hold));
    }

    @PostMapping("/holds/{id}/release")
    public ResponseEntity<StudentHold> releaseHold(@PathVariable Long id) { return ResponseEntity.ok(service.releaseHold(id)); }

    @GetMapping("/health-records")
    public ResponseEntity<List<StudentHealthRecord>> listHealth() { return ResponseEntity.ok(service.listHealthRecords()); }

    @PostMapping("/health-records")
    public ResponseEntity<StudentHealthRecord> upsertHealth(@RequestBody StudentHealthRecord record) {
        return ResponseEntity.ok(service.upsertHealthRecord(record));
    }

    @GetMapping("/question-bank")
    public ResponseEntity<List<ExamQuestion>> listQuestions(@RequestParam(required = false) String courseCode) {
        return ResponseEntity.ok(service.listQuestions(courseCode));
    }

    @PostMapping("/question-bank")
    public ResponseEntity<ExamQuestion> addQuestion(@RequestBody ExamQuestion question) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addQuestion(question));
    }

    @GetMapping("/installments")
    public ResponseEntity<List<FeeInstallmentPlan>> listInstallments(@RequestParam(required = false) Long studentFeeId) {
        return ResponseEntity.ok(service.listInstallments(studentFeeId));
    }

    @PostMapping("/installments/generate")
    public ResponseEntity<List<FeeInstallmentPlan>> generateInstallments(@RequestBody Map<String, Object> body) {
        Long studentFeeId = Long.valueOf(body.get("studentFeeId").toString());
        BigDecimal totalAmount = new BigDecimal(body.get("totalAmount").toString());
        int count = Integer.parseInt(body.getOrDefault("count", "3").toString());
        LocalDate firstDueDate = body.get("firstDueDate") != null ? LocalDate.parse(body.get("firstDueDate").toString()) : null;
        return ResponseEntity.status(HttpStatus.CREATED).body(service.generateInstallments(studentFeeId, totalAmount, count, firstDueDate));
    }

    @PostMapping("/installments/{id}/late-fine")
    public ResponseEntity<FeeInstallmentPlan> applyLateFine(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        BigDecimal fine = new BigDecimal(body.get("fineAmount").toString());
        return ResponseEntity.ok(service.applyLateFine(id, fine));
    }

    @GetMapping("/hr/openings")
    public ResponseEntity<List<HrJobOpening>> listOpenings() { return ResponseEntity.ok(service.listJobOpenings()); }

    @PostMapping("/hr/openings")
    public ResponseEntity<HrJobOpening> createOpening(@RequestBody HrJobOpening opening) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveJobOpening(opening));
    }

    @GetMapping("/hr/appraisals")
    public ResponseEntity<List<HrAppraisal>> listAppraisals() { return ResponseEntity.ok(service.listAppraisals()); }

    @PostMapping("/hr/appraisals")
    public ResponseEntity<HrAppraisal> createAppraisal(@RequestBody HrAppraisal appraisal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveAppraisal(appraisal));
    }
}
