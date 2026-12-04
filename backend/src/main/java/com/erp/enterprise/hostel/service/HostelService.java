package com.erp.enterprise.hostel.service;

import com.erp.common.exception.BusinessException;
import com.erp.common.exception.ResourceNotFoundException;
import com.erp.enterprise.hostel.entity.*;
import com.erp.enterprise.hostel.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class HostelService {

    private final HostelRepository hostelRepository;
    private final HostelRoomRepository roomRepository;
    private final HostelAllocationRepository allocationRepository;
    private final HostelVisitorRepository visitorRepository;
    private final HostelMaintenanceRequestRepository maintenanceRepository;

    public HostelService(HostelRepository hostelRepository,
                         HostelRoomRepository roomRepository,
                         HostelAllocationRepository allocationRepository,
                         HostelVisitorRepository visitorRepository,
                         HostelMaintenanceRequestRepository maintenanceRepository) {
        this.hostelRepository = hostelRepository;
        this.roomRepository = roomRepository;
        this.allocationRepository = allocationRepository;
        this.visitorRepository = visitorRepository;
        this.maintenanceRepository = maintenanceRepository;
    }

    public List<Hostel> listHostels() { return hostelRepository.findAll(); }
    public Hostel createHostel(Hostel hostel) { return hostelRepository.save(hostel); }

    public List<HostelRoom> listRooms(Long hostelId) {
        return hostelId != null ? roomRepository.findByHostelId(hostelId) : roomRepository.findAll();
    }

    @Transactional
    public HostelRoom createRoom(HostelRoom room) {
        hostelRepository.findById(room.getHostelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hostel not found: " + room.getHostelId()));
        if (room.getOccupiedBeds() == null) room.setOccupiedBeds(0);
        room.setStatus(room.getOccupiedBeds() >= room.getBedCapacity() ? "FULL" : "AVAILABLE");
        return roomRepository.save(room);
    }

    public List<HostelAllocation> listAllocations() { return allocationRepository.findAll(); }

    @Transactional
    public HostelAllocation allocateBed(HostelAllocation req) {
        HostelRoom room = roomRepository.findById(req.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Hostel room not found: " + req.getRoomId()));
        if (room.getOccupiedBeds() >= room.getBedCapacity()) {
            throw new BusinessException("Room " + room.getRoomNumber() + " has no vacant beds");
        }
        room.setOccupiedBeds(room.getOccupiedBeds() + 1);
        room.setStatus(room.getOccupiedBeds() >= room.getBedCapacity() ? "FULL" : "AVAILABLE");
        roomRepository.save(room);

        req.setStatus("ACTIVE");
        if (req.getCheckInDate() == null) req.setCheckInDate(LocalDate.now());
        return allocationRepository.save(req);
    }

    @Transactional
    public HostelAllocation checkoutAllocation(Long allocationId) {
        HostelAllocation allocation = allocationRepository.findById(allocationId)
                .orElseThrow(() -> new ResourceNotFoundException("Allocation not found: " + allocationId));
        if ("CHECKED_OUT".equals(allocation.getStatus())) {
            return allocation;
        }
        allocation.setStatus("CHECKED_OUT");
        allocation.setCheckOutDate(LocalDate.now());
        HostelAllocation saved = allocationRepository.save(allocation);

        roomRepository.findById(allocation.getRoomId()).ifPresent(room -> {
            room.setOccupiedBeds(Math.max(0, room.getOccupiedBeds() - 1));
            room.setStatus(room.getOccupiedBeds() >= room.getBedCapacity() ? "FULL" : "AVAILABLE");
            roomRepository.save(room);
        });
        return saved;
    }

    public List<HostelVisitor> listVisitors() { return visitorRepository.findAll(); }
    public HostelVisitor logVisitor(HostelVisitor visitor) { return visitorRepository.save(visitor); }

    @Transactional
    public HostelVisitor checkoutVisitor(Long visitorId) {
        HostelVisitor v = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor log not found: " + visitorId));
        v.setCheckOutAt(LocalDateTime.now());
        return visitorRepository.save(v);
    }

    public List<HostelMaintenanceRequest> listMaintenance() { return maintenanceRepository.findAll(); }
    public HostelMaintenanceRequest createMaintenance(HostelMaintenanceRequest req) { return maintenanceRepository.save(req); }

    @Transactional
    public HostelMaintenanceRequest updateMaintenanceStatus(Long id, String status) {
        HostelMaintenanceRequest req = maintenanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found: " + id));
        req.setStatus(status);
        return maintenanceRepository.save(req);
    }

    public Map<String, Object> getAnalytics() {
        List<HostelRoom> rooms = roomRepository.findAll();
        int totalBeds = rooms.stream().mapToInt(r -> r.getBedCapacity() != null ? r.getBedCapacity() : 0).sum();
        int occupiedBeds = rooms.stream().mapToInt(r -> r.getOccupiedBeds() != null ? r.getOccupiedBeds() : 0).sum();
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalHostels", hostelRepository.count());
        stats.put("totalRooms", rooms.size());
        stats.put("totalBeds", totalBeds);
        stats.put("occupiedBeds", occupiedBeds);
        stats.put("vacantBeds", Math.max(0, totalBeds - occupiedBeds));
        stats.put("openMaintenance", maintenanceRepository.findAll().stream().filter(m -> !"RESOLVED".equalsIgnoreCase(m.getStatus())).count());
        return stats;
    }
}
