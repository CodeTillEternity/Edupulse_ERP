package com.erp.subscription.service;

import com.erp.multitenancy.entity.TenantRegistry;
import com.erp.multitenancy.repository.TenantRegistryRepository;
import com.erp.multitenancy.service.TenantProvisioningService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SaaSBillingServiceTest {

    @Mock
    private TenantRegistryRepository tenantRegistryRepository;
    @Mock
    private TenantProvisioningService tenantProvisioningService;

    private SaaSBillingService billingService;
    private TenantRegistry sampleTenant;

    @BeforeEach
    void setUp() {
        billingService = new SaaSBillingService(tenantRegistryRepository, tenantProvisioningService, new ObjectMapper());
        billingService.setRazorpayKeyId("rzp_test_placeholder");
        billingService.setRazorpayKeySecret("rzp_secret_placeholder");

        sampleTenant = new TenantRegistry();
        sampleTenant.setTenantId("t1");
        sampleTenant.setInstitutionName("Apex Institute");
        sampleTenant.setSubdomain("apex");
        sampleTenant.setAdminEmail("admin@apex.edu");
    }

    @Test
    void createSubscriptionForUpgrade_computesExactTierAmountsInPaise() {
        when(tenantRegistryRepository.findById("t1")).thenReturn(Optional.of(sampleTenant));

        Map<String, Object> starter = billingService.createSubscriptionForUpgrade("t1", "STARTER");
        assertThat(starter.get("amount")).isEqualTo(500000L);
        assertThat(starter.get("tier")).isEqualTo("STARTER");
        assertThat(starter.get("currency")).isEqualTo("INR");

        Map<String, Object> pro = billingService.createSubscriptionForUpgrade("t1", "PROFESSIONAL");
        assertThat(pro.get("amount")).isEqualTo(1500000L);
        assertThat(pro.get("tier")).isEqualTo("PROFESSIONAL");

        Map<String, Object> enterprise = billingService.createSubscriptionForUpgrade("t1", "ENTERPRISE");
        assertThat(enterprise.get("amount")).isEqualTo(2500000L);
        assertThat(enterprise.get("tier")).isEqualTo("ENTERPRISE");
    }
}
