package com.college.erp.service;

import com.college.erp.dto.request.LoginRequest;
import com.college.erp.dto.request.SignupRequest;
import com.college.erp.dto.response.JwtResponse;
import com.college.erp.dto.response.MessageResponse;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);

    MessageResponse registerUser(SignupRequest signUpRequest);
}
