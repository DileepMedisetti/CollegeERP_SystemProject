package com.college.erp.service;

import java.util.List;
import java.util.Map;

import com.college.erp.entity.Timetable;

public interface PrincipalService {
    // KPI Stats (Total Students, Faculty, Fee Collected, Fee Pending, Overall Pass
    // %)
    Map<String, Object> getInstitutionStats();

    // List of academic stats per department (Pass/Fail counts)
    List<Map<String, Object>> getDepartmentAcademicStats();

    // List of fee stats per department (Collected/Pending)
    List<Map<String, Object>> getDepartmentFeeStats();

    // Search/List all students (Enriched with Fee Status)
    List<com.college.erp.dto.response.StudentFeeDTO> getAllStudents();

    // Get timetable for a specific department and semester
    List<Timetable> getTimetable(Long departmentId, Integer semester);
}
