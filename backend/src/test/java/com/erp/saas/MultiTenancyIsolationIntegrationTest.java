package com.erp.saas;

import com.erp.auth.dto.LoginRequest;
import com.erp.multitenancy.TenantContext;
import com.erp.multitenancy.dto.TenantRegistrationRequest;
import com.erp.multitenancy.model.AccountStatus;
import com.erp.multitenancy.service.TenantProvisioningService;
import com.erp.security.jwt.JwtService;
import com.erp.subscription.entity.SubscriptionPlan;
import com.erp.subscription.entity.TenantSubscription;
import com.erp.subscription.repository.SubscriptionPlanRepository;
import com.erp.subscription.repository.TenantSubscriptionRepository;
import com.erp.subscription.service.EntitlementService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class MultiTenancyIsolationIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private EntitlementService entitlementService;

    @Autowired
    private SubscriptionPlanRepository subscriptionPlanRepository;

    @Autowired
    private TenantSubscriptionRepository tenantSubscriptionRepository;

    @Autowired
    private TenantProvisioningService tenantProvisioningService;

    @AfterEach
    void cleanupContext() {
        TenantContext.clear();
    }

    @Test
    @DisplayName("Full E2E Multi-Tenancy: Registration, Per-Tenant View, Data Isolation, Spoof Protection & Feature Quotas")
    void fullMultiTenancyIsolationAndPerTenantAbstraction() throws Exception {
        String suffix = UUID.randomUUID().toString().substring(0, 6);
        String alphaName = "Alpha Institute " + suffix;
        String betaName = "Beta Academy " + suffix;
        String alphaEmail = "alpha." + suffix + "@alpha.edu";
        String betaEmail = "beta." + suffix + "@beta.edu";
        String password = "StrongPassword123!";

        // 1. Register Tenant A and Tenant B through public onboarding API
        TenantRegistrationRequest alphaReq = new TenantRegistrationRequest();
        alphaReq.setInstitutionName(alphaName);
        alphaReq.setAdminName("Alpha Admin");
        alphaReq.setAdminEmail(alphaEmail);
        alphaReq.setAdminPassword(password);

        MvcResult alphaRegRes = mockMvc.perform(post("/api/v1/saas/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(alphaReq)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode alphaRegJson = objectMapper.readTree(alphaRegRes.getResponse().getContentAsString());
        String alphaTenantId = alphaRegJson.path("data").path("tenantId").asText();
        assertThat(alphaTenantId).startsWith("tenant-alpha-institute-");

        TenantRegistrationRequest betaReq = new TenantRegistrationRequest();
        betaReq.setInstitutionName(betaName);
        betaReq.setAdminName("Beta Admin");
        betaReq.setAdminEmail(betaEmail);
        betaReq.setAdminPassword(password);

        MvcResult betaRegRes = mockMvc.perform(post("/api/v1/saas/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(betaReq)))
                .andExpect(status().isCreated())
                .andReturn();

        JsonNode betaRegJson = objectMapper.readTree(betaRegRes.getResponse().getContentAsString());
        String betaTenantId = betaRegJson.path("data").path("tenantId").asText();
        assertThat(betaTenantId).startsWith("tenant-beta-academy-");
        assertThat(alphaTenantId).isNotEqualTo(betaTenantId);

        // 2. Authenticate both admins and verify JWT tenant_id claims
        String alphaToken = loginAndGetAccessToken(alphaEmail, password);
        String betaToken = loginAndGetAccessToken(betaEmail, password);
        assertThat(jwtService.extractTenantId(alphaToken)).isEqualTo(alphaTenantId);
        assertThat(jwtService.extractTenantId(betaToken)).isEqualTo(betaTenantId);

        // 3. Per-tenant white-label view: each subdomain resolves its own branding
        String alphaSlug = alphaTenantId.replaceFirst("^tenant-", "");
        String betaSlug = betaTenantId.replaceFirst("^tenant-", "");
        MvcResult alphaBrandRes = mockMvc.perform(get("/api/v1/public/branding/" + alphaSlug))
                .andExpect(status().isOk())
                .andReturn();
        MvcResult betaBrandRes = mockMvc.perform(get("/api/v1/public/branding/" + betaSlug))
                .andExpect(status().isOk())
                .andReturn();
        assertThat(alphaBrandRes.getResponse().getContentAsString()).contains(alphaName).doesNotContain(betaName);
        assertThat(betaBrandRes.getResponse().getContentAsString()).contains(betaName).doesNotContain(alphaName);

        // 4. Data isolation: Tenant A creates a Department; Tenant B must NOT see it
        String deptName = "Quantum Engineering " + suffix;
        mockMvc.perform(post("/api/v1/departments")
                        .header("Authorization", "Bearer " + alphaToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", deptName,
                                "code", "QE-" + suffix.toUpperCase()
                        ))))
                .andExpect(status().is2xxSuccessful());

        MvcResult alphaDepts = mockMvc.perform(get("/api/v1/departments")
                        .header("Authorization", "Bearer " + alphaToken))
                .andExpect(status().isOk())
                .andReturn();
        assertThat(alphaDepts.getResponse().getContentAsString()).contains(deptName);

        MvcResult betaDepts = mockMvc.perform(get("/api/v1/departments")
                        .header("Authorization", "Bearer " + betaToken))
                .andExpect(status().isOk())
                .andReturn();
        assertThat(betaDepts.getResponse().getContentAsString()).doesNotContain(deptName);

        // 5. Cross-tenant header spoofing protection: Tenant B sends X-Tenant-Id of Tenant A
        MvcResult spoofAttempt = mockMvc.perform(get("/api/v1/departments")
                        .header("Authorization", "Bearer " + betaToken)
                        .header("X-Tenant-Id", alphaTenantId))
                .andExpect(status().isUnauthorized())
                .andReturn();
        assertThat(spoofAttempt.getResponse().getContentAsString()).contains("TENANT_MISMATCH").doesNotContain(deptName);

        // 6. Per-tenant feature & quota abstraction
        assertThat(entitlementService.canAddStudent(alphaTenantId, 150)).isFalse();
        assertThat(entitlementService.hasApiAccess(alphaTenantId)).isFalse();

        SubscriptionPlan enterprisePlan = subscriptionPlanRepository.findByNameIgnoreCase("Enterprise")
                .orElseGet(() -> subscriptionPlanRepository.save(new SubscriptionPlan("Enterprise", 10000, 102400, true)));
        tenantSubscriptionRepository.findFirstByTenantIdAndIsActiveTrueOrderByCreatedAtDesc(betaTenantId)
                .ifPresent(existing -> {
                    existing.setIsActive(false);
                    tenantSubscriptionRepository.save(existing);
                });
        tenantSubscriptionRepository.save(new TenantSubscription(
                betaTenantId,
                enterprisePlan,
                "ANNUAL",
                LocalDateTime.now().plusYears(1),
                true
        ));
        assertThat(entitlementService.canAddStudent(betaTenantId, 150)).isTrue();
        assertThat(entitlementService.hasApiAccess(betaTenantId)).isTrue();

        // 7. Tenant lifecycle isolation: suspending Beta blocks Beta writes without affecting Alpha
        tenantProvisioningService.updateTenantStatus(betaTenantId, AccountStatus.SUSPENDED);
        mockMvc.perform(post("/api/v1/departments")
                        .header("Authorization", "Bearer " + betaToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Blocked Dept " + suffix,
                                "code", "BLK-" + suffix.toUpperCase()
                        ))))
                .andExpect(status().is4xxClientError());

        mockMvc.perform(post("/api/v1/departments")
                        .header("Authorization", "Bearer " + alphaToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Alpha Second Dept " + suffix,
                                "code", "A2-" + suffix.toUpperCase()
                        ))))
                .andExpect(status().is2xxSuccessful());
    }

    private String loginAndGetAccessToken(String username, String password) throws Exception {
        MvcResult res = mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new LoginRequest(username, password, "ADMIN"))))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).path("accessToken").asText();
    }
}
