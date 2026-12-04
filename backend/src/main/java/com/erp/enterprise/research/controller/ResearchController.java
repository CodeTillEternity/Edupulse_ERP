package com.erp.enterprise.research.controller;

import com.erp.enterprise.research.entity.ResearchOutput;
import com.erp.enterprise.research.entity.ResearchProject;
import com.erp.enterprise.research.service.ResearchService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/research")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'FACULTY')")
public class ResearchController {

    private final ResearchService researchService;

    public ResearchController(ResearchService researchService) {
        this.researchService = researchService;
    }

    @GetMapping("/projects")
    public ResponseEntity<List<ResearchProject>> listProjects() { return ResponseEntity.ok(researchService.listProjects()); }

    @PostMapping("/projects")
    public ResponseEntity<ResearchProject> createProject(@RequestBody ResearchProject project) {
        return ResponseEntity.status(HttpStatus.CREATED).body(researchService.createProject(project));
    }

    @PatchMapping("/projects/{id}")
    public ResponseEntity<ResearchProject> updateGrant(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String status = body.get("status") != null ? body.get("status").toString() : null;
        BigDecimal spend = body.get("additionalSpend") != null ? new BigDecimal(body.get("additionalSpend").toString()) : null;
        return ResponseEntity.ok(researchService.updateGrantStatus(id, status, spend));
    }

    @GetMapping("/outputs")
    public ResponseEntity<List<ResearchOutput>> listOutputs() { return ResponseEntity.ok(researchService.listOutputs()); }

    @PostMapping("/outputs")
    public ResponseEntity<ResearchOutput> recordOutput(@RequestBody ResearchOutput output) {
        return ResponseEntity.status(HttpStatus.CREATED).body(researchService.recordOutput(output));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> analytics() { return ResponseEntity.ok(researchService.getAnalytics()); }
}
