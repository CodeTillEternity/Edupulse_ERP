package com.erp.enterprise.securityops.service;

import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.securityops.entity.*;
import com.erp.enterprise.securityops.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class SecurityOpsService {

    private final ApiAccessKeyRepository keyRepo;
    private final UserLoginActivityRepository loginRepo;
    private final DelegatedAccessGrantRepository grantRepo;

    public SecurityOpsService(ApiAccessKeyRepository keyRepo,
                              UserLoginActivityRepository loginRepo,
                              DelegatedAccessGrantRepository grantRepo) {
        this.keyRepo = keyRepo;
        this.loginRepo = loginRepo;
        this.grantRepo = grantRepo;
    }

    public List<ApiAccessKey> listApiKeys() { return keyRepo.findAll(); }

    @Transactional
    public Map<String, Object> generateApiKey(String keyName, String scopes, Integer validDays) {
        String rawSecret = "ep_live_" + UUID.randomUUID().toString().replace("-", "");
        ApiAccessKey key = new ApiAccessKey();
        key.setKeyName(keyName);
        key.setKeyPrefix(rawSecret.substring(0, 14));
        key.setKeyHash(sha256(rawSecret));
        key.setScopes(scopes != null && !scopes.isBlank() ? scopes : "READ_ONLY");
        if (validDays != null && validDays > 0) {
            key.setExpiresAt(LocalDateTime.now().plusDays(validDays));
        }
        ApiAccessKey saved = keyRepo.save(key);
        return Map.of(
                "id", saved.getId() != null ? saved.getId() : 0L,
                "keyName", saved.getKeyName(),
                "keyPrefix", saved.getKeyPrefix(),
                "plainTextKey", rawSecret,
                "scopes", saved.getScopes()
        );
    }

    @Transactional
    public ApiAccessKey revokeApiKey(Long id) {
        ApiAccessKey key = keyRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("API key not found: " + id));
        key.setIsActive(false);
        return keyRepo.save(key);
    }

    public List<UserLoginActivity> listLoginActivities() { return loginRepo.findAll(); }

    public UserLoginActivity recordLoginActivity(UserLoginActivity activity) { return loginRepo.save(activity); }

    public List<DelegatedAccessGrant> listDelegatedGrants() { return grantRepo.findAll(); }

    @Transactional
    public DelegatedAccessGrant grantDelegatedAccess(DelegatedAccessGrant grant) {
        if (grant.getValidUntil() == null) {
            grant.setValidUntil(LocalDateTime.now().plusDays(7));
        }
        return grantRepo.save(grant);
    }

    @Transactional
    public DelegatedAccessGrant revokeDelegatedAccess(Long id) {
        DelegatedAccessGrant grant = grantRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Delegation grant not found: " + id));
        grant.setIsActive(false);
        return grantRepo.save(grant);
    }

    private String sha256(String input) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 unavailable", e);
        }
    }
}
