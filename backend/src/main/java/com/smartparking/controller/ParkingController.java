package com.smartparking.controller;

import com.smartparking.model.*;
import com.smartparking.service.ParkingService;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/parking")
@CrossOrigin(origins = "http://localhost:3000")
public class ParkingController {

    private final ParkingService service;

    public ParkingController(ParkingService service){
        this.service = service;
    }

    @PostMapping("/create-slots")
    public List<ParkingSlot> createSlots(@RequestParam int totalSlots){
        return service.createSlots(totalSlots);
    }

    @PostMapping("/park")
    public ParkingSession park(@RequestBody Map<String,String> req){
        return service.parkVehicle(req.get("vehicleNumber"));
    }

    @PostMapping("/exit")
    public ParkingSession exit(@RequestParam String vehicleNumber){
        return service.exitVehicle(vehicleNumber);
    }

    @GetMapping("/history")
    public List<ParkingSession> history(){
        return service.history();
    }

    @DeleteMapping("/history")
    public String deleteHistory(){

        service.deleteAllHistory();

        return "Parking history deleted";
    }

    @DeleteMapping("/history/{vehicleNumber}")
    public String deleteVehicle(@PathVariable String vehicleNumber){

        service.deleteVehicleHistory(vehicleNumber);

        return "Vehicle history deleted";
    }

    @GetMapping("/stats")
    public Map<String,Long> stats(){
        return service.slotStats();
    }

    // GET SLOTS
    @GetMapping("/slots")
    public List<ParkingSlot> getSlots(){
        return service.getSlots();
    }

    // DELETE SLOT
    @DeleteMapping("/slots/{id}")
    public String deleteSlot(@PathVariable Long id){

        service.deleteSlot(id);

        return "Slot deleted";
    }

    // TOGGLE SLOT
    @PutMapping("/slots/{id}")
    public ParkingSlot updateSlot(@PathVariable Long id,
                                  @RequestParam boolean occupied){

        return service.updateSlot(id, occupied);
    }

}