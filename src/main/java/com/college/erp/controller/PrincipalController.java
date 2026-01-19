package com.college.erp.controller;

import com.college.erp.service.PrincipalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/principal")
@PreAuthorize("hasRole('PRINCIPAL') or hasRole('ADMIN')")
public class PrincipalController {

    @Autowired
    PrincipalService principalService;

    @GetMapping("/stats")
    public ResponseEntity<?> getInstitutionStats() {
        return ResponseEntity.ok(principalService.getInstitutionStats());
    }

    @GetMapping("/academics")
    public ResponseEntity<?> getDepartmentAcademicStats() {
        return ResponseEntity.ok(principalService.getDepartmentAcademicStats());
    }

    @GetMapping("/fees")
    public ResponseEntity<?> getDepartmentFeeStats() {
        return ResponseEntity.ok(principalService.getDepartmentFeeStats());
    }

    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(principalService.getAllStudents());
    }

    @GetMapping("/timetables")
    public ResponseEntity<?> getTimetables(@RequestParam(required = false) Long departmentId,
            @RequestParam(required = false) Integer semester) {
        return ResponseEntity.ok(principalService.getTimetable(departmentId, semester));
    }
}
