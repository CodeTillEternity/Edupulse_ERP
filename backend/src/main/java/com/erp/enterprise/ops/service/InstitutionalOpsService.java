package com.erp.enterprise.ops.service;

import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.ops.entity.*;
import com.erp.enterprise.ops.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class InstitutionalOpsService {

    private final OrgGovernanceBodyRepository governanceRepo;
    private final StudentHoldRepository holdRepo;
    private final StudentHealthRecordRepository healthRepo;
    private final ExamQuestionRepository questionRepo;
    private final FeeInstallmentPlanRepository installmentRepo;
    private final HrJobOpeningRepository jobOpeningRepo;
    private final HrAppraisalRepository appraisalRepo;

    public InstitutionalOpsService(OrgGovernanceBodyRepository governanceRepo,
                                   StudentHoldRepository holdRepo,
                                   StudentHealthRecordRepository healthRepo,
                                   ExamQuestionRepository questionRepo,
                                   FeeInstallmentPlanRepository installmentRepo,
                                   HrJobOpeningRepository jobOpeningRepo,
                                   HrAppraisalRepository appraisalRepo) {
        this.governanceRepo = governanceRepo;
        this.holdRepo = holdRepo;
        this.healthRepo = healthRepo;
        this.questionRepo = questionRepo;
        this.installmentRepo = installmentRepo;
        this.jobOpeningRepo = jobOpeningRepo;
        this.appraisalRepo = appraisalRepo;
    }

    // Governance (Domain 5)
    public List<OrgGovernanceBody> listGovernanceBodies() { return governanceRepo.findAll(); }
    public OrgGovernanceBody saveGovernanceBody(OrgGovernanceBody body) { return governanceRepo.save(body); }

    // Student Holds & Health (Domain 7)
    public List<StudentHold> listHolds(Long studentId) {
        return studentId != null ? holdRepo.findByStudentIdAndIsActiveTrue(studentId) : holdRepo.findAll();
    }
    public StudentHold placeHold(StudentHold hold) { return holdRepo.save(hold); }
    @Transactional
    public StudentHold releaseHold(Long holdId) {
        StudentHold hold = holdRepo.findById(holdId)
                .orElseThrow(() -> new ResourceNotFoundException("Hold not found: " + holdId));
        hold.setIsActive(false);
        hold.setReleasedAt(LocalDateTime.now());
        return holdRepo.save(hold);
    }

    public List<StudentHealthRecord> listHealthRecords() { return healthRepo.findAll(); }
    @Transactional
    public StudentHealthRecord upsertHealthRecord(StudentHealthRecord record) {
        return healthRepo.findByStudentId(record.getStudentId())
                .map(existing -> {
                    existing.setBloodGroup(record.getBloodGroup());
                    existing.setAllergies(record.getAllergies());
                    existing.setMedicalConditions(record.getMedicalConditions());
                    existing.setEmergencyContactName(record.getEmergencyContactName());
                    existing.setEmergencyContactPhone(record.getEmergencyContactPhone());
                    existing.setUpdatedAt(LocalDateTime.now());
                    return healthRepo.save(existing);
                })
                .orElseGet(() -> healthRepo.save(record));
    }

    // Exam Question Bank (Domain 12)
    public List<ExamQuestion> listQuestions(String courseCode) {
        return (courseCode != null && !courseCode.isBlank())
                ? questionRepo.findByCourseCodeIgnoreCase(courseCode)
                : questionRepo.findAll();
    }
    public ExamQuestion addQuestion(ExamQuestion q) { return questionRepo.save(q); }

    // Fee Installments & Late Fines (Domain 14)
    @Transactional
    public List<FeeInstallmentPlan> generateInstallments(Long studentFeeId, BigDecimal totalAmount, int count, LocalDate firstDueDate) {
        if (count <= 0) throw new IllegalArgumentException("Installment count must be positive");
        BigDecimal each = totalAmount.divide(BigDecimal.valueOf(count), 2, RoundingMode.HALF_UP);
        List<FeeInstallmentPlan> plans = new ArrayList<>();
        LocalDate baseDate = firstDueDate != null ? firstDueDate : LocalDate.now().plusDays(15);
        for (int i = 1; i <= count; i++) {
            FeeInstallmentPlan p = new FeeInstallmentPlan();
            p.setStudentFeeId(studentFeeId);
            p.setInstallmentNumber(i);
            p.setDueDate(baseDate.plusMonths(i - 1L));
            p.setAmount(i == count ? totalAmount.subtract(each.multiply(BigDecimal.valueOf(count - 1L))) : each);
            p.setStatus("PENDING");
            plans.add(installmentRepo.save(p));
        }
        return plans;
    }

    @Transactional
    public FeeInstallmentPlan applyLateFine(Long installmentId, BigDecimal fineAmount) {
        FeeInstallmentPlan plan = installmentRepo.findById(installmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Installment not found: " + installmentId));
        plan.setLateFine(plan.getLateFine().add(fineAmount));
        plan.setStatus("OVERDUE");
        return installmentRepo.save(plan);
    }

    public List<FeeInstallmentPlan> listInstallments(Long studentFeeId) {
        return studentFeeId != null
                ? installmentRepo.findByStudentFeeIdOrderByInstallmentNumberAsc(studentFeeId)
                : installmentRepo.findAll();
    }

    // HR Recruitment & Appraisals (Domain 15)
    public List<HrJobOpening> listJobOpenings() { return jobOpeningRepo.findAll(); }
    public HrJobOpening saveJobOpening(HrJobOpening opening) { return jobOpeningRepo.save(opening); }
    public List<HrAppraisal> listAppraisals() { return appraisalRepo.findAll(); }
    public HrAppraisal saveAppraisal(HrAppraisal appraisal) { return appraisalRepo.save(appraisal); }
}
