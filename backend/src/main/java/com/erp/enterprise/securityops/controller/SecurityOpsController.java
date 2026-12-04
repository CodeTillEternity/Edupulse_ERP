package com.erp.enterprise.securityops.controller;

import com.erp.enterprise.securityops.entity.*;
import com.erp.enterprise.securityops.service.SecurityOpsService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/security-ops")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
public class SecurityOpsController {

    private final SecurityOpsService service;

    public SecurityOpsController(SecurityOpsService service) {
        this.service = service;
    }

    @GetMapping("/api-keys")
    public ResponseEntity<List<ApiAccessKey>> listKeys() { return ResponseEntity.ok(service.listApiKeys()); }

    @PostMapping("/api-keys")
    public ResponseEntity<Map<String, Object>> generateKey(@RequestBody Map<String, Object> body) {
        String keyName = body.get("keyName").toString();
        String scopes = body.get("scopes") != null ? body.get("scopes").toString() : "READ_ONLY";
        Integer validDays = body.get("validDays") != null ? Integer.valueOf(body.get("validDays").toString()) : 90;
        return ResponseEntity.status(HttpStatus.CREATED).body(service.generateApiKey(keyName, scopes, validDays));
    }

    @PostMapping("/api-keys/{id}/revoke")
    public ResponseEntity<ApiAccessKey> revokeKey(@PathVariable Long id) {
        return ResponseEntity.ok(service.revokeApiKey(id));
    }

    @GetMapping("/login-activity")
    public ResponseEntity<List<UserLoginActivity>> listActivity() { return ResponseEntity.ok(service.listLoginActivities()); }

    @PostMapping("/login-activity")
    public ResponseEntity<UserLoginActivity> recordActivity(@RequestBody UserLoginActivity activity) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.recordLoginActivity(activity));
    }

    @GetMapping("/delegations")
    public ResponseEntity<List<DelegatedAccessGrant>> listGrants() { return ResponseEntity.ok(service.listDelegatedGrants()); }

    @PostMapping("/delegations")
    public ResponseEntity<DelegatedAccessGrant> createGrant(@RequestBody DelegatedAccessGrant grant) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.grantDelegatedAccess(grant));
    }

    @PostMapping("/delegations/{id}/revoke")
    public ResponseEntity<DelegatedAccessGrant> revokeGrant(@PathVariable Long id) {
        return ResponseEntity.ok(service.revokeDelegatedAccess(id));
    }
}
