package com.college.erp.controller;

import com.college.erp.dto.request.LoginRequest;
import com.college.erp.dto.request.SignupRequest;
import com.college.erp.dto.response.JwtResponse;
import com.college.erp.dto.response.MessageResponse;
import com.college.erp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> authenticateUser(@RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(authService.authenticateUser(loginRequest));
    }

    @PostMapping("/register")
    // NOTE: In a real app, this might be restricted to Admin, but for signup demo
    // we keep it open or handle inside.
    // The requirement says "Register (ADMIN only)", so we can secure it in
    // WebSecurityConfig or PreAuthorize.
    // For init, we might want one open registration to create the admin.
    public ResponseEntity<MessageResponse> registerUser(@RequestBody SignupRequest signUpRequest) {
        return ResponseEntity.ok(authService.registerUser(signUpRequest));
    }
}
