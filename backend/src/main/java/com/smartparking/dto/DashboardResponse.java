package com.smartparking.dto;

public class DashboardResponse {

    private int totalSlots;
    private int occupiedSlots;
    private int availableSlots;
    private long revenue;

    public DashboardResponse(int totalSlots,int occupiedSlots,int availableSlots,long revenue){

        this.totalSlots = totalSlots;
        this.occupiedSlots = occupiedSlots;
        this.availableSlots = availableSlots;
        this.revenue = revenue;

    }

    public int getTotalSlots() {
        return totalSlots;
    }

    public int getOccupiedSlots() {
        return occupiedSlots;
    }

    public int getAvailableSlots() {
        return availableSlots;
    }

    public long getRevenue() {
        return revenue;
    }
}