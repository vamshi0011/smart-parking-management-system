package com.smartparking.repository;

import com.smartparking.model.*;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public class ParkingRepository {

    private final List<ParkingSlot> slots = new ArrayList<>();
    private final Map<String, ParkingSession> activeSessions = new HashMap<>();
    private final List<ParkingSession> history = new ArrayList<>();

    public List<ParkingSlot> getSlots() {
        return slots;
    }

    public Map<String, ParkingSession> getActiveSessions() {
        return activeSessions;
    }

    public List<ParkingSession> getHistory() {
        return history;
    }
}