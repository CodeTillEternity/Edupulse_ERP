package com.erp.enterprise.hostel.controller;

import com.erp.enterprise.hostel.entity.*;
import com.erp.enterprise.hostel.service.HostelService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/enterprise/hostels")
@PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'HOSTEL_WARDEN', 'FACULTY')")
public class HostelController {

    private final HostelService hostelService;

    public HostelController(HostelService hostelService) {
        this.hostelService = hostelService;
    }

    @GetMapping
    public ResponseEntity<List<Hostel>> listHostels() { return ResponseEntity.ok(hostelService.listHostels()); }

    @PostMapping
    public ResponseEntity<Hostel> createHostel(@RequestBody Hostel hostel) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelService.createHostel(hostel));
    }

    @GetMapping("/rooms")
    public ResponseEntity<List<HostelRoom>> listRooms(@RequestParam(required = false) Long hostelId) {
        return ResponseEntity.ok(hostelService.listRooms(hostelId));
    }

    @PostMapping("/rooms")
    public ResponseEntity<HostelRoom> createRoom(@RequestBody HostelRoom room) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelService.createRoom(room));
    }

    @GetMapping("/allocations")
    public ResponseEntity<List<HostelAllocation>> listAllocations() {
        return ResponseEntity.ok(hostelService.listAllocations());
    }

    @PostMapping("/allocations")
    public ResponseEntity<HostelAllocation> allocateBed(@RequestBody HostelAllocation allocation) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelService.allocateBed(allocation));
    }

    @PostMapping("/allocations/{id}/checkout")
    public ResponseEntity<HostelAllocation> checkoutAllocation(@PathVariable Long id) {
        return ResponseEntity.ok(hostelService.checkoutAllocation(id));
    }

    @GetMapping("/visitors")
    public ResponseEntity<List<HostelVisitor>> listVisitors() {
        return ResponseEntity.ok(hostelService.listVisitors());
    }

    @PostMapping("/visitors")
    public ResponseEntity<HostelVisitor> logVisitor(@RequestBody HostelVisitor visitor) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelService.logVisitor(visitor));
    }

    @PostMapping("/visitors/{id}/checkout")
    public ResponseEntity<HostelVisitor> checkoutVisitor(@PathVariable Long id) {
        return ResponseEntity.ok(hostelService.checkoutVisitor(id));
    }

    @GetMapping("/maintenance")
    public ResponseEntity<List<HostelMaintenanceRequest>> listMaintenance() {
        return ResponseEntity.ok(hostelService.listMaintenance());
    }

    @PostMapping("/maintenance")
    public ResponseEntity<HostelMaintenanceRequest> createMaintenance(@RequestBody HostelMaintenanceRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostelService.createMaintenance(req));
    }

    @PatchMapping("/maintenance/{id}/status")
    public ResponseEntity<HostelMaintenanceRequest> updateMaintenance(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(hostelService.updateMaintenanceStatus(id, body.getOrDefault("status", "RESOLVED")));
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> getAnalytics() {
        return ResponseEntity.ok(hostelService.getAnalytics());
    }
}
