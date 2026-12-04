package com.erp.enterprise.hostel.entity;

import com.erp.multitenancy.BaseTenantEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "hostel_rooms")
@Getter
@Setter
@NoArgsConstructor
public class HostelRoom extends BaseTenantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "hostel_id", nullable = false)
    private Long hostelId;

    @Column(name = "building_name", length = 100)
    private String buildingName;

    @Column(name = "floor_number", nullable = false)
    private Integer floorNumber = 1;

    @Column(name = "room_number", nullable = false, length = 40)
    private String roomNumber;

    @Column(name = "room_type", nullable = false, length = 40)
    private String roomType = "DOUBLE";

    @Column(name = "bed_capacity", nullable = false)
    private Integer bedCapacity = 2;

    @Column(name = "occupied_beds", nullable = false)
    private Integer occupiedBeds = 0;

    @Column(name = "monthly_fee", nullable = false, precision = 12, scale = 2)
    private BigDecimal monthlyFee = BigDecimal.ZERO;

    @Column(nullable = false, length = 30)
    private String status = "AVAILABLE";
}
