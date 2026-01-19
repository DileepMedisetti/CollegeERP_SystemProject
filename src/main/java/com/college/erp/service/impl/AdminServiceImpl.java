package com.college.erp.service.impl;

import com.college.erp.service.AdminService;
import com.college.erp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    UserRepository userRepository;

    @Autowired
    FacultyRepository facultyRepository;

    @Autowired
    DepartmentRepository departmentRepository;

    // Assuming SubjectRepository exists or will be managed via DepartmentService
    // But for stats we might need it. Let's check if SubjectRepository exists.
    // If not, we'll skip Subject count for now or add it.

    @Autowired
    FeeRepository feeRepository;

    @Override
    public Map<String, Object> getSystemStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalUsers = userRepository.count();
        long activeUsers = userRepository.countByEnabled(true);
        long disabledUsers = totalUsers - activeUsers;

        long totalDepartments = departmentRepository.count();
        long totalFaculty = facultyRepository.count();
        long pendingFaculty = facultyRepository.findByStatus("PENDING").size();

        stats.put("totalUsers", totalUsers);
        stats.put("activeUsers", activeUsers);
        stats.put("disabledUsers", disabledUsers);
        stats.put("totalDepartments", totalDepartments);
        stats.put("totalFaculty", totalFaculty);
        stats.put("pendingFaculty", pendingFaculty);

        return stats;
    }
}
