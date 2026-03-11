package com.smartparking.service;

import com.smartparking.model.*;
import com.smartparking.repository.*;
import com.smartparking.util.FeeCalculator;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class ParkingService {

    private final ParkingSlotRepository slotRepository;
    private final ParkingSessionRepository sessionRepository;

    public ParkingService(ParkingSlotRepository slotRepository,
                          ParkingSessionRepository sessionRepository) {
        this.slotRepository = slotRepository;
        this.sessionRepository = sessionRepository;
    }

    // CREATE SLOTS
    public List<ParkingSlot> createSlots(int totalSlots){

        slotRepository.deleteAll();

        for(int i=1;i<=totalSlots;i++){

            ParkingSlot slot = new ParkingSlot();

            slot.setSlotNumber(i);
            slot.setOccupied(false);

            slotRepository.save(slot);
        }

        return slotRepository.findAll();
    }

    // PARK VEHICLE
    public ParkingSession parkVehicle(String vehicleNumber){

        sessionRepository
                .findTopByVehicleNumberAndExitTimeIsNullOrderByEntryTimeDesc(vehicleNumber)
                .ifPresent(s -> {
                    throw new RuntimeException("Vehicle already parked");
                });

        ParkingSlot slot = slotRepository
                .findFirstByOccupiedFalseOrderBySlotNumberAsc()
                .orElseThrow(() -> new RuntimeException("Parking full"));

        slot.setOccupied(true);
        slotRepository.save(slot);

        ParkingSession session = new ParkingSession();

        session.setVehicleNumber(vehicleNumber);
        session.setSlotNumber(slot.getSlotNumber());
        session.setEntryTime(LocalDateTime.now());

        return sessionRepository.save(session);
    }

    // EXIT VEHICLE
    public ParkingSession exitVehicle(String vehicleNumber){

        ParkingSession session = sessionRepository
                .findTopByVehicleNumberAndExitTimeIsNullOrderByEntryTimeDesc(vehicleNumber)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        session.setExitTime(LocalDateTime.now());

        long fee = FeeCalculator.calculate(
                session.getEntryTime(),
                session.getExitTime()
        );

        session.setFee(fee);

        ParkingSlot slot = slotRepository
                .findAll()
                .stream()
                .filter(s -> s.getSlotNumber()==session.getSlotNumber())
                .findFirst()
                .orElseThrow();

        slot.setOccupied(false);

        slotRepository.save(slot);

        return sessionRepository.save(session);
    }

    // HISTORY
    public List<ParkingSession> history(){
        return sessionRepository.findAll();
    }

    // DELETE HISTORY
    public void deleteAllHistory(){

        sessionRepository.deleteAll();

        List<ParkingSlot> slots = slotRepository.findAll();

        for(ParkingSlot slot : slots){
            slot.setOccupied(false);
        }

        slotRepository.saveAll(slots);
    }

    // DELETE VEHICLE HISTORY
    public void deleteVehicleHistory(String vehicleNumber){
        sessionRepository.deleteByVehicleNumber(vehicleNumber);
    }

    // SLOT STATS
    public Map<String,Long> slotStats(){

        long available = slotRepository.countByOccupiedFalse();
        long occupied = slotRepository.countByOccupiedTrue();
        long total = available + occupied;

        Map<String,Long> stats = new HashMap<>();

        stats.put("totalSlots", total);
        stats.put("availableSlots", available);
        stats.put("occupiedSlots", occupied);

        return stats;
    }

    // GET ALL SLOTS
    public List<ParkingSlot> getSlots(){
        return slotRepository.findAll();
    }

    // DELETE SLOT
    public void deleteSlot(Long id){
        slotRepository.deleteById(id);
    }

    // TOGGLE SLOT STATUS
    public ParkingSlot updateSlot(Long id, boolean occupied){

        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        slot.setOccupied(occupied);

        return slotRepository.save(slot);
    }

}