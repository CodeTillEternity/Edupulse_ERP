package com.erp.enterprise.alumni.controller;

import com.erp.enterprise.alumni.entity.*;
import com.erp.enterprise.alumni.service.AlumniService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/alumni")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY')")
public class AlumniController {

    private final AlumniService alumniService;

    public AlumniController(AlumniService alumniService) {
        this.alumniService = alumniService;
    }

    @GetMapping("/profiles")
    public ResponseEntity<List<AlumniProfile>> listProfiles() { return ResponseEntity.ok(alumniService.listProfiles()); }

    @PostMapping("/profiles")
    public ResponseEntity<AlumniProfile> register(@RequestBody AlumniProfile profile) {
        return ResponseEntity.status(HttpStatus.CREATED).body(alumniService.registerAlumni(profile));
    }

    @GetMapping("/events")
    public ResponseEntity<List<AlumniEvent>> listEvents() { return ResponseEntity.ok(alumniService.listEvents()); }

    @PostMapping("/events")
    public ResponseEntity<AlumniEvent> createEvent(@RequestBody AlumniEvent event) {
        return ResponseEntity.status(HttpStatus.CREATED).body(alumniService.createEvent(event));
    }

    @GetMapping("/donations")
    public ResponseEntity<List<AlumniDonation>> listDonations() { return ResponseEntity.ok(alumniService.listDonations()); }

    @PostMapping("/donations")
    public ResponseEntity<AlumniDonation> recordDonation(@RequestBody AlumniDonation donation) {
        return ResponseEntity.status(HttpStatus.CREATED).body(alumniService.recordDonation(donation));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(alumniService.getAnalytics()); }
}
