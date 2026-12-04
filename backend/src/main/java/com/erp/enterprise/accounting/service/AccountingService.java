package com.erp.enterprise.accounting.service;

import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.accounting.entity.*;
import com.erp.enterprise.accounting.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class AccountingService {

    private final GlAccountRepository accountRepo;
    private final GlJournalEntryRepository journalRepo;
    private final DepartmentBudgetRepository budgetRepo;
    private final AccountsPayableBillRepository apRepo;
    private final ScholarshipProgramRepository scholarshipRepo;
    private final StudentScholarshipAwardRepository awardRepo;

    public AccountingService(GlAccountRepository accountRepo,
                             GlJournalEntryRepository journalRepo,
                             DepartmentBudgetRepository budgetRepo,
                             AccountsPayableBillRepository apRepo,
                             ScholarshipProgramRepository scholarshipRepo,
                             StudentScholarshipAwardRepository awardRepo) {
        this.accountRepo = accountRepo;
        this.journalRepo = journalRepo;
        this.budgetRepo = budgetRepo;
        this.apRepo = apRepo;
        this.scholarshipRepo = scholarshipRepo;
        this.awardRepo = awardRepo;
    }

    public List<GlAccount> listAccounts() { return accountRepo.findAll(); }

    public GlAccount createAccount(GlAccount account) { return accountRepo.save(account); }

    public List<GlJournalEntry> listJournalEntries() { return journalRepo.findAll(); }

    @Transactional
    public GlJournalEntry postJournalEntry(GlJournalEntry entry) {
        if (entry.getAmount() == null || entry.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Journal entry amount must be positive");
        }
        if (entry.getDebitAccountId().equals(entry.getCreditAccountId())) {
            throw new IllegalArgumentException("Debit and credit accounts must be distinct");
        }
        GlAccount debit = accountRepo.findById(entry.getDebitAccountId())
                .orElseThrow(() -> new ResourceNotFoundException("Debit GL account not found: " + entry.getDebitAccountId()));
        GlAccount credit = accountRepo.findById(entry.getCreditAccountId())
                .orElseThrow(() -> new ResourceNotFoundException("Credit GL account not found: " + entry.getCreditAccountId()));

        debit.setCurrentBalance(debit.getCurrentBalance().add(entry.getAmount()));
        credit.setCurrentBalance(credit.getCurrentBalance().subtract(entry.getAmount()));
        accountRepo.save(debit);
        accountRepo.save(credit);

        if (entry.getEntryNumber() == null || entry.getEntryNumber().isBlank()) {
            entry.setEntryNumber("JV-" + System.currentTimeMillis());
        }
        entry.setStatus("POSTED");
        return journalRepo.save(entry);
    }

    public List<DepartmentBudget> listBudgets() { return budgetRepo.findAll(); }

    public DepartmentBudget saveBudget(DepartmentBudget budget) { return budgetRepo.save(budget); }

    @Transactional
    public DepartmentBudget recordBudgetSpend(Long budgetId, BigDecimal amount) {
        DepartmentBudget budget = budgetRepo.findById(budgetId)
                .orElseThrow(() -> new ResourceNotFoundException("Budget not found: " + budgetId));
        BigDecimal nextSpent = budget.getSpentAmount().add(amount);
        if (nextSpent.compareTo(budget.getAllocatedAmount()) > 0) {
            throw new IllegalStateException("Spend exceeds allocated department budget");
        }
        budget.setSpentAmount(nextSpent);
        return budgetRepo.save(budget);
    }

    public List<AccountsPayableBill> listPayables() { return apRepo.findAll(); }

    public AccountsPayableBill createPayable(AccountsPayableBill bill) { return apRepo.save(bill); }

    @Transactional
    public AccountsPayableBill markPayablePaid(Long id) {
        AccountsPayableBill bill = apRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payable bill not found: " + id));
        bill.setStatus("PAID");
        bill.setPaidAt(LocalDateTime.now());
        return apRepo.save(bill);
    }

    public List<ScholarshipProgram> listScholarships() { return scholarshipRepo.findAll(); }

    public ScholarshipProgram createScholarship(ScholarshipProgram program) { return scholarshipRepo.save(program); }

    public List<StudentScholarshipAward> listAwards() { return awardRepo.findAll(); }

    @Transactional
    public StudentScholarshipAward awardScholarship(StudentScholarshipAward award) {
        ScholarshipProgram program = scholarshipRepo.findById(award.getScholarshipId())
                .orElseThrow(() -> new ResourceNotFoundException("Scholarship not found: " + award.getScholarshipId()));
        if (program.getAwardedCount() >= program.getMaxAwards()) {
            throw new IllegalStateException("Scholarship award quota reached for " + program.getName());
        }
        program.setAwardedCount(program.getAwardedCount() + 1);
        scholarshipRepo.save(program);
        return awardRepo.save(award);
    }

    public Map<String, Object> getAnalytics() {
        List<DepartmentBudget> budgets = budgetRepo.findAll();
        BigDecimal totalBudget = budgets.stream().map(DepartmentBudget::getAllocatedAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalSpent = budgets.stream().map(DepartmentBudget::getSpentAmount).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal pendingPayables = apRepo.findAll().stream()
                .filter(b -> !"PAID".equalsIgnoreCase(b.getStatus()))
                .map(AccountsPayableBill::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalScholarshipsAwarded = awardRepo.findAll().stream()
                .map(StudentScholarshipAward::getAwardedAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return Map.of(
                "totalAccounts", accountRepo.count(),
                "totalJournalEntries", journalRepo.count(),
                "totalBudgetAllocated", totalBudget,
                "totalBudgetSpent", totalSpent,
                "pendingPayablesAmount", pendingPayables,
                "totalScholarshipsAwarded", totalScholarshipsAwarded
        );
    }
}
