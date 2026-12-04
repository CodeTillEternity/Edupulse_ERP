package com.erp.enterprise.alumni.service;

import com.erp.enterprise.alumni.entity.AlumniDonation;
import com.erp.enterprise.alumni.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AlumniServiceTest {

    @Mock private AlumniProfileRepository profileRepo;
    @Mock private AlumniEventRepository eventRepo;
    @Mock private AlumniDonationRepository donationRepo;

    private AlumniService service;

    @BeforeEach
    void setUp() { service = new AlumniService(profileRepo, eventRepo, donationRepo); }

    @Test
    void getAnalytics_AggregatesFundsRaised() {
        AlumniDonation d1 = new AlumniDonation();
        d1.setAmount(new BigDecimal("25000.00"));
        AlumniDonation d2 = new AlumniDonation();
        d2.setAmount(new BigDecimal("75000.00"));

        when(profileRepo.count()).thenReturn(120L);
        when(eventRepo.count()).thenReturn(3L);
        when(donationRepo.findAll()).thenReturn(List.of(d1, d2));

        Map<String, Object> stats = service.getAnalytics();
        assertEquals(120L, stats.get("totalAlumni"));
        assertEquals(new BigDecimal("100000.00"), stats.get("totalFundsRaised"));
    }
}
