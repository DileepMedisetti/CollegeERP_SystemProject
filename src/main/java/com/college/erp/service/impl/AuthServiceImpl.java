package com.college.erp.service.impl;

import com.college.erp.dto.request.LoginRequest;
import com.college.erp.dto.request.SignupRequest;
import com.college.erp.dto.response.JwtResponse;
import com.college.erp.dto.response.MessageResponse;
import com.college.erp.entity.Role;
import com.college.erp.entity.User;
import com.college.erp.repository.RoleRepository;
import com.college.erp.repository.UserRepository;
import com.college.erp.security.jwt.JwtUtils;
import com.college.erp.security.services.UserDetailsImpl;
import com.college.erp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    RoleRepository roleRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    com.college.erp.repository.DepartmentRepository departmentRepository;

    @Autowired
    com.college.erp.repository.StudentRepository studentRepository;

    @Autowired
    com.college.erp.repository.FacultyRepository facultyRepository;

    @Autowired
    com.college.erp.repository.FeeRepository feeRepository;

    @Override
    public JwtResponse authenticateUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        // Faculty Approval Check
        if (roles.contains("ROLE_FACULTY")) {
            com.college.erp.entity.Faculty faculty = facultyRepository.findByUserId(userDetails.getId())
                    .orElse(null);

            if (faculty != null) {
                String status = faculty.getStatus();
                if ("PENDING".equalsIgnoreCase(status)) {
                    throw new org.springframework.security.authentication.LockedException(
                            "You have to wait for hod approval.");
                } else if ("REJECTED".equalsIgnoreCase(status)) {
                    throw new org.springframework.security.authentication.LockedException(
                            "You don’t have permission. You are rejected.");
                }
            }
        }

        return new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                roles);
    }

    @Override
    public MessageResponse registerUser(SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return new MessageResponse("Error: Username is already taken!");
        }

        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return new MessageResponse("Error: Email is already in use!");
        }

        // STRICT ALLOW-LIST VALIDATION
        // Only "STUDENT" and "FACULTY" are allowed via public registration.
        Set<String> strRoles = signUpRequest.getRole();
        if (strRoles != null) {
            for (String role : strRoles) {
                String normalizedRole = role.toUpperCase();
                if (!normalizedRole.equals("STUDENT") && !normalizedRole.equals("FACULTY")) {
                    return new MessageResponse(
                            "Error: Public registration is restricted to STUDENT and FACULTY roles only. " +
                                    "Role '" + role + "' cannot be self-registered.");
                }
            }
        }

        // Create new user's account
        User user = new User(signUpRequest.getUsername(),
                encoder.encode(signUpRequest.getPassword()),
                signUpRequest.getEmail());

        Set<Role> roles = new HashSet<>();

        if (strRoles == null) {
            Role userRole = roleRepository.findByName("STUDENT")
                    .orElseGet(() -> roleRepository.save(new Role("STUDENT")));
            roles.add(userRole);
        } else {
            strRoles.forEach(role -> {
                String roleName = role.toUpperCase();
                Role mappedRole = roleRepository.findByName(roleName)
                        .orElseGet(() -> roleRepository.save(new Role(roleName)));
                roles.add(mappedRole);
            });
        }

        user.setRoles(roles);
        User savedUser = userRepository.save(user);

        // Handle Profile Creation based on Role
        if (strRoles != null) {
            if (strRoles.contains("STUDENT")) {
                com.college.erp.entity.Department dept = null;
                if (signUpRequest.getDepartment() != null) {
                    dept = departmentRepository.findByCode(signUpRequest.getDepartment())
                            .orElse(null);
                }

                com.college.erp.entity.Student student = new com.college.erp.entity.Student();
                student.setUser(savedUser);
                student.setName(signUpRequest.getFullName());
                student.setRollNumber(signUpRequest.getRegistrationNumber());
                student.setDepartment(dept);
                student.setStartYear(signUpRequest.getStartYear());
                student.setEndYear(signUpRequest.getEndYear());
                student.setSemester(signUpRequest.getSemester());
                studentRepository.save(student);

                // Create Fee Record
                com.college.erp.entity.Fee fee = new com.college.erp.entity.Fee();
                fee.setStudent(student);

                java.math.BigDecimal feeAmount = java.math.BigDecimal.ZERO;
                String deptCode = (dept != null) ? dept.getCode() : "";

                // Determine Fee Amount based on Department
                switch (deptCode.toUpperCase()) {
                    case "CSE":
                    case "IT":
                        feeAmount = new java.math.BigDecimal("150000.00");
                        break;
                    case "AIML":
                    case "CAD":
                    case "CSM":
                        feeAmount = new java.math.BigDecimal("125000.00");
                        break;
                    case "ECE":
                        feeAmount = new java.math.BigDecimal("100000.00");
                        break;
                    case "EEE":
                    case "MECH":
                    case "CIVIL":
                        feeAmount = new java.math.BigDecimal("75000.00");
                        break;
                    default:
                        feeAmount = new java.math.BigDecimal("75000.00");
                }

                fee.setTotalFee(feeAmount);
                fee.setPaidFee(java.math.BigDecimal.ZERO);
                fee.setDueFee(feeAmount);
                fee.setStatus("PENDING");
                feeRepository.save(fee);

            } else if (strRoles.contains("FACULTY")) {
                com.college.erp.entity.Department dept = null;
                if (signUpRequest.getDepartment() != null) {
                    dept = departmentRepository.findByCode(signUpRequest.getDepartment())
                            .orElse(null);
                }

                com.college.erp.entity.Faculty faculty = new com.college.erp.entity.Faculty();
                faculty.setUser(savedUser);
                faculty.setName(signUpRequest.getFullName());
                faculty.setDepartment(dept);
                faculty.setStatus("PENDING");
                facultyRepository.save(faculty);
            }
        }

        return new MessageResponse("User registered successfully!");
    }
}
