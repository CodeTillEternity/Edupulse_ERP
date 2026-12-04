package com.erp.enterprise.placement.controller;

import com.erp.enterprise.placement.entity.*;
import com.erp.enterprise.placement.service.PlacementService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/placements")
public class PlacementController {

    private final PlacementService placementService;

    public PlacementController(PlacementService placementService) {
        this.placementService = placementService;
    }

    @GetMapping("/companies")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<List<PlacementCompany>> listCompanies() { return ResponseEntity.ok(placementService.listCompanies()); }

    @PostMapping("/companies")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<PlacementCompany> createCompany(@RequestBody PlacementCompany company) {
        return ResponseEntity.status(HttpStatus.CREATED).body(placementService.createCompany(company));
    }

    @GetMapping("/jobs")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<List<PlacementJob>> listJobs() { return ResponseEntity.ok(placementService.listJobs()); }

    @PostMapping("/jobs")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<PlacementJob> createJob(@RequestBody PlacementJob job) {
        return ResponseEntity.status(HttpStatus.CREATED).body(placementService.createJob(job));
    }

    @GetMapping("/applications")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<List<PlacementApplication>> listApplications(@RequestParam(required = false) Long jobId) {
        return ResponseEntity.ok(placementService.listApplications(jobId));
    }

    @PostMapping("/applications")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'STUDENT')")
    public ResponseEntity<PlacementApplication> apply(@RequestBody PlacementApplication app) {
        return ResponseEntity.status(HttpStatus.CREATED).body(placementService.applyForJob(app));
    }

    @PatchMapping("/applications/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<PlacementApplication> updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String status = body.get("status") != null ? body.get("status").toString() : null;
        LocalDateTime interviewAt = body.get("interviewAt") != null ? LocalDateTime.parse(body.get("interviewAt").toString()) : null;
        BigDecimal offeredCtc = body.get("offeredCtcLpa") != null ? new BigDecimal(body.get("offeredCtcLpa").toString()) : null;
        return ResponseEntity.ok(placementService.updateApplicationStatus(id, status, interviewAt, offeredCtc));
    }

    @GetMapping("/analytics")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY')")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(placementService.getAnalytics()); }
}
