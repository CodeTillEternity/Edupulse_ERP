package com.erp.enterprise.accounting.repository;

import com.erp.enterprise.accounting.entity.GlJournalEntry;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GlJournalEntryRepository extends JpaRepository<GlJournalEntry, Long> {
}
