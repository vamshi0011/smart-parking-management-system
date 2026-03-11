package com.smartparking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartparking.model.ParkingSession;

import java.util.Optional;

public interface ParkingSessionRepository extends JpaRepository<ParkingSession, Long> {

    Optional<ParkingSession> findTopByVehicleNumberAndExitTimeIsNullOrderByEntryTimeDesc(String vehicleNumber);

    void deleteByVehicleNumber(String vehicleNumber);

}