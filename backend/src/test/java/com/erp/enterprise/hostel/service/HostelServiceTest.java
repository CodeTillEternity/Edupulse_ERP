package com.erp.enterprise.hostel.service;

import com.erp.common.exception.BusinessException;
import com.erp.enterprise.hostel.entity.HostelAllocation;
import com.erp.enterprise.hostel.entity.HostelRoom;
import com.erp.enterprise.hostel.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class HostelServiceTest {

    @Mock private HostelRepository hostelRepo;
    @Mock private HostelRoomRepository roomRepo;
    @Mock private HostelAllocationRepository allocationRepo;
    @Mock private HostelVisitorRepository visitorRepo;
    @Mock private HostelMaintenanceRequestRepository maintenanceRepo;

    private HostelService hostelService;

    @BeforeEach
    void setUp() {
        hostelService = new HostelService(hostelRepo, roomRepo, allocationRepo, visitorRepo, maintenanceRepo);
    }

    @Test
    void allocateBed_IncrementsOccupancyAndRejectsWhenFull() {
        HostelRoom room = new HostelRoom();
        room.setId(5L);
        room.setRoomNumber("B-201");
        room.setBedCapacity(1);
        room.setOccupiedBeds(0);

        when(roomRepo.findById(5L)).thenReturn(Optional.of(room));
        when(roomRepo.save(any())).thenAnswer(i -> i.getArgument(0));
        when(allocationRepo.save(any())).thenAnswer(i -> i.getArgument(0));

        HostelAllocation alloc = new HostelAllocation();
        alloc.setRoomId(5L);
        alloc.setStudentId(101L);
        alloc.setStudentName("Aarav");

        HostelAllocation saved = hostelService.allocateBed(alloc);
        assertEquals("ACTIVE", saved.getStatus());
        assertEquals(1, room.getOccupiedBeds());
        assertEquals("FULL", room.getStatus());

        assertThrows(BusinessException.class, () -> hostelService.allocateBed(new HostelAllocation() {{ setRoomId(5L); }}));
    }

    @Test
    void checkoutAllocation_DecrementsOccupancyAndMarksAvailable() {
        HostelRoom room = new HostelRoom();
        room.setId(5L);
        room.setBedCapacity(2);
        room.setOccupiedBeds(2);
        room.setStatus("FULL");

        HostelAllocation alloc = new HostelAllocation();
        alloc.setId(11L);
        alloc.setRoomId(5L);
        alloc.setStatus("ACTIVE");

        when(allocationRepo.findById(11L)).thenReturn(Optional.of(alloc));
        when(allocationRepo.save(any())).thenAnswer(i -> i.getArgument(0));
        when(roomRepo.findById(5L)).thenReturn(Optional.of(room));

        HostelAllocation result = hostelService.checkoutAllocation(11L);
        assertEquals("CHECKED_OUT", result.getStatus());
        assertEquals(1, room.getOccupiedBeds());
        assertEquals("AVAILABLE", room.getStatus());
    }
}
