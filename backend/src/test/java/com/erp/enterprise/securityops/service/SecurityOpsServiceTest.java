package com.erp.enterprise.securityops.service;

import com.erp.enterprise.securityops.entity.ApiAccessKey;
import com.erp.enterprise.securityops.entity.DelegatedAccessGrant;
import com.erp.enterprise.securityops.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SecurityOpsServiceTest {

    @Mock private ApiAccessKeyRepository keyRepo;
    @Mock private UserLoginActivityRepository loginRepo;
    @Mock private DelegatedAccessGrantRepository grantRepo;

    private SecurityOpsService service;

    @BeforeEach
    void setUp() {
        service = new SecurityOpsService(keyRepo, loginRepo, grantRepo);
    }

    @Test
    void generateApiKey_hashesSecretAndReturnsPlainTextOnce() {
        when(keyRepo.save(any())).thenAnswer(inv -> {
            ApiAccessKey k = inv.getArgument(0);
            k.setId(1L);
            return k;
        });

        Map<String, Object> res = service.generateApiKey("LMS Sync", "READ_ONLY", 30);
        String plain = (String) res.get("plainTextKey");
        assertThat(plain).startsWith("ep_live_");
        assertThat(res.get("keyPrefix")).isEqualTo(plain.substring(0, 14));
    }

    @Test
    void revokeDelegatedAccess_disablesGrant() {
        DelegatedAccessGrant grant = new DelegatedAccessGrant();
        grant.setId(5L);
        grant.setIsActive(true);
        when(grantRepo.findById(5L)).thenReturn(Optional.of(grant));
        when(grantRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        DelegatedAccessGrant revoked = service.revokeDelegatedAccess(5L);
        assertThat(revoked.getIsActive()).isFalse();
    }
}
