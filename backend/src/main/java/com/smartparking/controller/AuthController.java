package com.smartparking.controller;

import com.smartparking.dto.LoginRequest;
import com.smartparking.dto.ApiResponse;
import com.smartparking.model.User;
import com.smartparking.repository.UserRepository;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ApiResponse login(@RequestBody LoginRequest request) {

        User user = userRepository.findByUsername(request.getUsername());

        if (user == null) {
            return new ApiResponse(false, "User not found", null);
        }

        if (!user.getPassword().equals(request.getPassword())) {
            return new ApiResponse(false, "Invalid password", null);
        }

        return new ApiResponse(true, "Login successful", user);
    }
}