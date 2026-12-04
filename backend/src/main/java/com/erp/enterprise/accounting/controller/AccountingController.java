package com.erp.enterprise.accounting.controller;

import com.erp.enterprise.accounting.entity.*;
import com.erp.enterprise.accounting.service.AccountingService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/accounting")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FINANCE', 'FINANCE_MANAGER')")
public class AccountingController {

    private final AccountingService service;

    public AccountingController(AccountingService service) {
        this.service = service;
    }

    @GetMapping("/accounts")
    public ResponseEntity<List<GlAccount>> listAccounts() { return ResponseEntity.ok(service.listAccounts()); }

    @PostMapping("/accounts")
    public ResponseEntity<GlAccount> createAccount(@RequestBody GlAccount account) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createAccount(account));
    }

    @GetMapping("/journals")
    public ResponseEntity<List<GlJournalEntry>> listJournals() { return ResponseEntity.ok(service.listJournalEntries()); }

    @PostMapping("/journals")
    public ResponseEntity<GlJournalEntry> postJournal(@RequestBody GlJournalEntry entry) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.postJournalEntry(entry));
    }

    @GetMapping("/budgets")
    public ResponseEntity<List<DepartmentBudget>> listBudgets() { return ResponseEntity.ok(service.listBudgets()); }

    @PostMapping("/budgets")
    public ResponseEntity<DepartmentBudget> saveBudget(@RequestBody DepartmentBudget budget) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.saveBudget(budget));
    }

    @PostMapping("/budgets/{id}/spend")
    public ResponseEntity<DepartmentBudget> recordSpend(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(service.recordBudgetSpend(id, new BigDecimal(body.get("amount").toString())));
    }

    @GetMapping("/payables")
    public ResponseEntity<List<AccountsPayableBill>> listPayables() { return ResponseEntity.ok(service.listPayables()); }

    @PostMapping("/payables")
    public ResponseEntity<AccountsPayableBill> createPayable(@RequestBody AccountsPayableBill bill) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createPayable(bill));
    }

    @PostMapping("/payables/{id}/pay")
    public ResponseEntity<AccountsPayableBill> markPaid(@PathVariable Long id) {
        return ResponseEntity.ok(service.markPayablePaid(id));
    }

    @GetMapping("/scholarships")
    public ResponseEntity<List<ScholarshipProgram>> listScholarships() { return ResponseEntity.ok(service.listScholarships()); }

    @PostMapping("/scholarships")
    public ResponseEntity<ScholarshipProgram> createScholarship(@RequestBody ScholarshipProgram program) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createScholarship(program));
    }

    @GetMapping("/awards")
    public ResponseEntity<List<StudentScholarshipAward>> listAwards() { return ResponseEntity.ok(service.listAwards()); }

    @PostMapping("/awards")
    public ResponseEntity<StudentScholarshipAward> awardScholarship(@RequestBody StudentScholarshipAward award) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.awardScholarship(award));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(service.getAnalytics()); }
}
