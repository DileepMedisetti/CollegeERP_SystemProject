package com.college.erp.controller;

import com.college.erp.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@PreAuthorize("hasRole('STUDENT')")
public class StudentController {
    @Autowired
    StudentService studentService;

    @GetMapping("/profile/{userId}")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentProfile(userId));
    }

    @GetMapping("/marks/{userId}")
    public ResponseEntity<?> getMarks(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentMarks(userId));
    }

    @GetMapping("/attendance/{userId}")
    public ResponseEntity<?> getAttendance(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentAttendance(userId));
    }

    @GetMapping("/fees/{userId}")
    public ResponseEntity<?> getFees(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentFees(userId));
    }

    @GetMapping("/timetable/{userId}")
    public ResponseEntity<?> getTimetable(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getStudentTimetable(userId));
    }

    @PostMapping("/pay-fee")
    public ResponseEntity<?> payFee(@RequestBody java.util.Map<String, Object> paymentData) {
        Long userId = Long.valueOf(paymentData.get("userId").toString());
        Double amount = Double.valueOf(paymentData.get("amount").toString());
        return ResponseEntity.ok(studentService.payFee(userId, amount));
    }

    @GetMapping("/payments/{userId}")
    public ResponseEntity<?> getPayments(@PathVariable Long userId) {
        return ResponseEntity.ok(studentService.getPaymentHistory(userId));
    }
}
