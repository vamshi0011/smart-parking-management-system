package com.smartparking.util;

import java.time.Duration;
import java.time.LocalDateTime;

public class FeeCalculator {

    private static final int RATE_PER_HOUR = 20;

    public static long calculate(LocalDateTime entry, LocalDateTime exit) {

        long hours = Duration.between(entry, exit).toHours();

        if (hours <= 0) {
            hours = 1;
        }

        return hours * RATE_PER_HOUR;
    }
}