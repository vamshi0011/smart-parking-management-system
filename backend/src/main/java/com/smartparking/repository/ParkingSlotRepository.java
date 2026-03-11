package com.smartparking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartparking.model.ParkingSlot;

import java.util.Optional;

public interface ParkingSlotRepository extends JpaRepository<ParkingSlot, Long> {

    Optional<ParkingSlot> findFirstByOccupiedFalseOrderBySlotNumberAsc();

    long countByOccupiedFalse();

    long countByOccupiedTrue();

}