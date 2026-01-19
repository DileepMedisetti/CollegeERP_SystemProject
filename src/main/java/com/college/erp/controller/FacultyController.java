package com.college.erp.controller;

import com.college.erp.entity.Attendance;
import com.college.erp.entity.Marks;
import com.college.erp.service.FacultyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/faculty")
@PreAuthorize("hasAnyRole('FACULTY', 'HOD', 'PRINCIPAL')")
public class FacultyController {
    @Autowired
    FacultyService facultyService;

    @Autowired
    com.college.erp.repository.SubjectRepository subjectRepository;

    @Autowired
    com.college.erp.service.SubjectRuleService subjectRuleService;

    @PostMapping("/attendance")
    public ResponseEntity<?> markAttendance(@RequestBody Attendance attendance,
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.college.erp.security.services.UserDetailsImpl userDetails) {
        if (userDetails == null)
            return ResponseEntity.status(401).build();

        // STRICT VALIDATION
        if (attendance.getSubject() != null && attendance.getSubject().getId() != null) {
            com.college.erp.entity.Subject subject = subjectRepository.findById(attendance.getSubject().getId())
                    .orElseThrow(() -> new RuntimeException("Subject not found"));
            subjectRuleService.validateSemesterSubjects(subject.getDepartment(), subject.getSemester());
        }

        return ResponseEntity.ok(facultyService.markAttendance(attendance, userDetails.getId()));
    }

    @PostMapping("/marks")
    public ResponseEntity<?> uploadMarks(@RequestBody Marks marks,
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.college.erp.security.services.UserDetailsImpl userDetails) {
        if (userDetails == null)
            return ResponseEntity.status(401).build();

        // STRICT VALIDATION
        if (marks.getSubject() != null && marks.getSubject().getId() != null) {
            com.college.erp.entity.Subject subject = subjectRepository.findById(marks.getSubject().getId())
                    .orElseThrow(() -> new RuntimeException("Subject not found"));
            subjectRuleService.validateSemesterSubjects(subject.getDepartment(), subject.getSemester());
        }

        return ResponseEntity.ok(facultyService.uploadMarks(marks, userDetails.getId()));
    }

    @GetMapping("/subjects")
    public ResponseEntity<?> getAssignedSubjects(
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.college.erp.security.services.UserDetailsImpl userDetails) {
        if (userDetails == null)
            return ResponseEntity.status(401).build();
        return ResponseEntity.ok(facultyService.getAssignedSubjects(userDetails.getId()));
    }

    @GetMapping("/subjects/students/{subjectId}")
    public ResponseEntity<?> getStudentsForSubject(@PathVariable Long subjectId,
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.college.erp.security.services.UserDetailsImpl userDetails) {
        if (userDetails == null)
            return ResponseEntity.status(401).build();
        return ResponseEntity.ok(facultyService.getStudentsForSubject(subjectId, userDetails.getId()));
    }

    @GetMapping("/timetable")
    public ResponseEntity<?> getFacultyTimetable(
            @org.springframework.security.core.annotation.AuthenticationPrincipal com.college.erp.security.services.UserDetailsImpl userDetails) {
        if (userDetails == null)
            return ResponseEntity.status(401).build();
        return ResponseEntity.ok(facultyService.getFacultyTimetable(userDetails.getId()));
    }
}
