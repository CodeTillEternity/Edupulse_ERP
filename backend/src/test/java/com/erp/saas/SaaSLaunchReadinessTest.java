package com.erp.saas;

import com.erp.common.ratelimit.RateLimitInterceptor;
import com.erp.subscription.entity.SubscriptionPlan;
import com.erp.subscription.entity.TenantSubscription;
import com.erp.subscription.repository.SubscriptionPlanRepository;
import com.erp.subscription.repository.TenantSubscriptionRepository;
import com.erp.auth.dto.ResetPasswordRequestDTO;
import com.erp.auth.entity.AppUser;
import com.erp.auth.entity.PasswordResetToken;
import com.erp.faculty.repository.FacultyRepository;
import com.erp.auth.repository.PasswordResetTokenRepository;
import com.erp.student.repository.StudentRepository;
import com.erp.auth.repository.UserRepository;
import com.erp.auth.service.PasswordResetServiceImpl;
import com.erp.config.DatabaseConfig;
import com.erp.multitenancy.TenantContext;
import com.erp.multitenancy.TenantFilter;
import com.erp.multitenancy.entity.TenantRegistry;
import com.erp.multitenancy.model.AccountStatus;
import com.erp.multitenancy.repository.TenantRegistryRepository;
import com.erp.multitenancy.service.TenantDatabaseUpgradeService;
import com.erp.multitenancy.service.TenantProvisioningService;
import com.erp.security.jwt.JwtService;
import com.erp.subscription.service.SaaSBillingService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.Instant;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicReference;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SaaSLaunchReadinessTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private StudentRepository studentRepository;
    @Mock
    private FacultyRepository facultyRepository;
    @Mock
    private PasswordResetTokenRepository passwordResetTokenRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private ApplicationEventPublisher eventPublisher;
    @Mock
    private JwtService jwtService;
    @Mock
    private TenantRegistryRepository tenantRegistryRepository;
    @Mock
    private TenantProvisioningService tenantProvisioningService;
    @Mock
    private TenantSubscriptionRepository tenantSubscriptionRepository;
    @Mock
    private SubscriptionPlanRepository subscriptionPlanRepository;
    @Mock
    private TenantDatabaseUpgradeService tenantDatabaseUpgradeService;

    @AfterEach
    void tearDown() {
        TenantContext.clear();
    }

    @Test
    void normalizeJdbcPropertiesConvertsRenderPostgresUri() {
        DataSourceProperties props = new DataSourceProperties();
        props.setUrl("postgresql://edupulse_user:s3cr3t@dpg-abc123.oregon-postgres.render.com:5432/edupulse?sslmode=require");

        DatabaseConfig.normalizeJdbcProperties(props);

        assertThat(props.getUrl())
                .isEqualTo("jdbc:postgresql://dpg-abc123.oregon-postgres.render.com:5432/edupulse?sslmode=require");
        assertThat(props.getUsername()).isEqualTo("edupulse_user");
        assertThat(props.getPassword()).isEqualTo("s3cr3t");
        assertThat(props.determineDriverClassName()).isEqualTo("org.postgresql.Driver");
    }

    @Test
    void resetPasswordEnforcesMinimumEightCharPolicy() {
        PasswordResetServiceImpl service = new PasswordResetServiceImpl(
                userRepository,
                studentRepository,
                facultyRepository,
                passwordResetTokenRepository,
                passwordEncoder,
                eventPublisher
        );

        ResetPasswordRequestDTO shortReq = new ResetPasswordRequestDTO("valid-token", "short7");
        assertThatThrownBy(() -> service.resetPassword(shortReq))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("8 characters");

        AppUser user = new AppUser();
        user.setId(10L);
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken("valid-token");
        resetToken.setUser(user);
        resetToken.setExpiryDate(Instant.now().plusSeconds(600));

        when(passwordResetTokenRepository.findByToken("valid-token")).thenReturn(Optional.of(resetToken));
        when(passwordEncoder.encode("StrongPass123!")).thenReturn("encoded-hash");

        service.resetPassword(new ResetPasswordRequestDTO("valid-token", "StrongPass123!"));

        verify(userRepository).save(user);
        verify(passwordResetTokenRepository).delete(resetToken);
    }

    @Test
    void tenantFilterQueriesControlPlaneBeforeSwitchingToDedicatedTenantContext() throws Exception {
        TenantFilter filter = new TenantFilter(jwtService, tenantRegistryRepository);
        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/v1/students");
        request.addHeader("Authorization", "Bearer test.jwt.token");
        MockHttpServletResponse response = new MockHttpServletResponse();

        when(jwtService.extractTenantId("test.jwt.token")).thenReturn("vip_campus");

        AtomicReference<String> contextDuringLookup = new AtomicReference<>();
        AtomicReference<String> contextInsideChain = new AtomicReference<>();

        TenantRegistry vipTenant = new TenantRegistry();
        vipTenant.setTenantId("vip_campus");
        vipTenant.setAccountStatus(AccountStatus.ACTIVE);
        vipTenant.setDatabaseMode("DEDICATED");

        when(tenantRegistryRepository.findById("vip_campus")).thenAnswer(invocation -> {
            contextDuringLookup.set(TenantContext.getTenantId());
            return Optional.of(vipTenant);
        });

        FilterChain chain = (req, res) -> contextInsideChain.set(TenantContext.getTenantId());

        filter.doFilter(request, response, chain);

        assertThat(contextDuringLookup.get()).isEqualTo("default");
        assertThat(contextInsideChain.get()).isEqualTo("vip_campus");
        assertThat(TenantContext.getTenantId()).isNull();
    }

    @Test
    void billingWebhookActivatesSubscriptionAndSeparatesCancelDedupKeys() throws Exception {
        SaaSBillingService billingService = new SaaSBillingService(
                tenantRegistryRepository,
                tenantProvisioningService,
                new ObjectMapper()
        );
        ReflectionTestUtils.setField(billingService, "tenantSubscriptionRepository", tenantSubscriptionRepository);
        ReflectionTestUtils.setField(billingService, "subscriptionPlanRepository", subscriptionPlanRepository);
        ReflectionTestUtils.setField(billingService, "tenantDatabaseUpgradeService", tenantDatabaseUpgradeService);
        ReflectionTestUtils.setField(billingService, "proPlanId", "plan_pro_123");

        TenantRegistry tenant = new TenantRegistry();
        tenant.setTenantId("oxford_erp");
        tenant.setInstitutionName("Oxford ERP");
        tenant.setAdminEmail("admin@oxford.edu");
        tenant.setAccountStatus(AccountStatus.TRIAL);
        tenant.setSubscriptionTier("TRIAL");
        tenant.setDatabaseMode("SHARED");

        SubscriptionPlan proPlan = new SubscriptionPlan("Pro", 2500, 25600, true);
        when(tenantRegistryRepository.findById("oxford_erp")).thenReturn(Optional.of(tenant));
        when(subscriptionPlanRepository.findByNameIgnoreCase("PRO")).thenReturn(Optional.of(proPlan));
        when(tenantSubscriptionRepository.findFirstByTenantIdAndIsActiveTrueOrderByCreatedAtDesc("oxford_erp"))
                .thenReturn(Optional.empty());

        String chargedPayload = """
                {
                  "event": "subscription.charged",
                  "payload": {
                    "subscription": {
                      "entity": {
                        "id": "sub_123",
                        "plan_id": "plan_pro_123",
                        "notes": {
                          "tenantId": "oxford_erp",
                          "tier": "PRO",
                          "databaseMode": "SHARED"
                        }
                      }
                    }
                  }
                }
                """;

        billingService.handleSubscriptionCharged(chargedPayload, "");

        assertThat(tenant.getAccountStatus()).isEqualTo(AccountStatus.ACTIVE);
        assertThat(tenant.getSubscriptionTier()).isEqualTo("PRO");
        verify(tenantSubscriptionRepository).save(any(TenantSubscription.class));

        String cancelPayload = """
                {
                  "event": "subscription.cancelled",
                  "payload": {
                    "subscription": {
                      "entity": {
                        "id": "sub_123",
                        "notes": {
                          "tenantId": "oxford_erp"
                        }
                      }
                    }
                  }
                }
                """;

        billingService.handleSubscriptionCancelled(cancelPayload, "");
        verify(tenantProvisioningService).updateTenantStatus("oxford_erp", AccountStatus.SUSPENDED);
    }

    @Test
    void rateLimitInterceptorEnforcesStrictAuthLimitAndIgnoresSpoofedLeftXForwardedFor() throws Exception {
        RateLimitInterceptor interceptor = new RateLimitInterceptor();

        for (int i = 0; i < RateLimitInterceptor.STRICT_AUTH_RPM_LIMIT; i++) {
            MockHttpServletRequest req = new MockHttpServletRequest("POST", "/auth/login");
            req.addHeader("X-Forwarded-For", "198.51.100." + (i + 1) + ", 203.0.113.50");
            MockHttpServletResponse res = new MockHttpServletResponse();
            assertThat(interceptor.preHandle(req, res, new Object())).isTrue();
        }

        MockHttpServletRequest blockedReq = new MockHttpServletRequest("POST", "/auth/login");
        blockedReq.addHeader("X-Forwarded-For", "198.51.100.250, 203.0.113.50");
        MockHttpServletResponse blockedRes = new MockHttpServletResponse();

        assertThat(interceptor.preHandle(blockedReq, blockedRes, new Object())).isFalse();
        assertThat(blockedRes.getStatus()).isEqualTo(429);
    }

    @Test
    void tenantFilterEnforcesTenantIsolationOnStudentPhotoEndpoint() throws Exception {
        when(jwtService.extractTenantId("tenant-beta-jwt")).thenReturn("tenant-beta");

        TenantFilter filter = new TenantFilter(jwtService, tenantRegistryRepository);
        MockHttpServletRequest req = new MockHttpServletRequest("GET", "/api/v1/students/42/photo");
        req.addHeader("Authorization", "Bearer tenant-beta-jwt");
        MockHttpServletResponse res = new MockHttpServletResponse();

        AtomicReference<String> observedTenant = new AtomicReference<>();
        FilterChain chain = (request, response) -> observedTenant.set(TenantContext.getTenantId());

        filter.doFilter(req, res, chain);
        assertThat(observedTenant.get()).isEqualTo("tenant-beta");
    }

    @Test
    void tenantProvisioningRejectsWeakAdminPasswordUnderEightChars() {
        TenantProvisioningService service = new TenantProvisioningService(
                tenantRegistryRepository,
                userRepository,
                passwordEncoder
        );

        assertThatThrownBy(() -> service.provisionNewInstitution("Secure Academy", "admin@secure.edu", "123456", "Admin"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("8 characters");
    }
}
