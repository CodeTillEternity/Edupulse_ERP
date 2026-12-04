package com.erp.enterprise.accounting.service;

import com.erp.enterprise.accounting.entity.*;
import com.erp.enterprise.accounting.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AccountingServiceTest {

    @Mock private GlAccountRepository accountRepo;
    @Mock private GlJournalEntryRepository journalRepo;
    @Mock private DepartmentBudgetRepository budgetRepo;
    @Mock private AccountsPayableBillRepository apRepo;
    @Mock private ScholarshipProgramRepository scholarshipRepo;
    @Mock private StudentScholarshipAwardRepository awardRepo;

    private AccountingService service;

    @BeforeEach
    void setUp() {
        service = new AccountingService(accountRepo, journalRepo, budgetRepo, apRepo, scholarshipRepo, awardRepo);
    }

    @Test
    void postJournalEntry_updatesDebitAndCreditBalances() {
        GlAccount cash = new GlAccount();
        cash.setId(1L);
        cash.setAccountCode("1001");
        cash.setAccountName("Cash & Bank");
        cash.setAccountType("ASSET");
        cash.setCurrentBalance(new BigDecimal("10000.00"));

        GlAccount tuitionRev = new GlAccount();
        tuitionRev.setId(2L);
        tuitionRev.setAccountCode("4001");
        tuitionRev.setAccountName("Tuition Revenue");
        tuitionRev.setAccountType("REVENUE");
        tuitionRev.setCurrentBalance(new BigDecimal("0.00"));

        when(accountRepo.findById(1L)).thenReturn(Optional.of(cash));
        when(accountRepo.findById(2L)).thenReturn(Optional.of(tuitionRev));
        when(journalRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        GlJournalEntry entry = new GlJournalEntry();
        entry.setDebitAccountId(1L);
        entry.setCreditAccountId(2L);
        entry.setAmount(new BigDecimal("2500.00"));
        entry.setDescription("Semester tuition batch posting");

        GlJournalEntry saved = service.postJournalEntry(entry);
        assertThat(saved.getStatus()).isEqualTo("POSTED");
        assertThat(cash.getCurrentBalance()).isEqualByComparingTo("12500.00");
        assertThat(tuitionRev.getCurrentBalance()).isEqualByComparingTo("-2500.00");
    }

    @Test
    void awardScholarship_enforcesQuotaAndIncrementsCount() {
        ScholarshipProgram merit = new ScholarshipProgram();
        merit.setId(10L);
        merit.setName("Merit Excellence");
        merit.setMaxAwards(1);
        merit.setAwardedCount(0);

        when(scholarshipRepo.findById(10L)).thenReturn(Optional.of(merit));
        when(awardRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        StudentScholarshipAward award = new StudentScholarshipAward();
        award.setScholarshipId(10L);
        award.setStudentId(101L);
        award.setStudentName("Aarav Sharma");
        award.setAwardedAmount(new BigDecimal("15000.00"));
        award.setAcademicYear("2026-27");

        service.awardScholarship(award);
        assertThat(merit.getAwardedCount()).isEqualTo(1);

        assertThatThrownBy(() -> service.awardScholarship(award))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("quota reached");
    }
}
