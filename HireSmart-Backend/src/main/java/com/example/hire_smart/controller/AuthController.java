package com.example.hire_smart.controller;

import com.example.hire_smart.dto.AuthResponse;
import com.example.hire_smart.dto.LoginRequest;
import com.example.hire_smart.dto.RegisterRequest;
import com.example.hire_smart.dto.UserResponse;
import com.example.hire_smart.services.AuthServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
public class AuthController {

    private final AuthServices authServices;

    public AuthController(AuthServices authServices) {
        this.authServices = authServices;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @RequestBody RegisterRequest request) {

        UserResponse response = authServices.register(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {
        AuthResponse response = authServices.login(request);
        return ResponseEntity.ok(response);
    }
}
