package com.college.erp.controller;

import com.college.erp.dto.request.PaymentRequestDTO;
import com.college.erp.service.AccountantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accountant")
@PreAuthorize("hasRole('ACCOUNTANT') or hasRole('ADMIN')")
public class AccountantController {

    @Autowired
    private AccountantService accountantService;

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats() {
        return ResponseEntity.ok(accountantService.getDashboardStats());
    }

    @GetMapping("/fees")
    public ResponseEntity<?> getAllStudentFees() {
        return ResponseEntity.ok(accountantService.getAllStudentFees());
    }

    @PostMapping("/payments")
    public ResponseEntity<?> recordPayment(@RequestBody PaymentRequestDTO paymentRequest) {
        return ResponseEntity.ok(accountantService.recordPayment(paymentRequest));
    }

    @GetMapping("/payments/history")
    public ResponseEntity<?> getPaymentHistory() {
        return ResponseEntity.ok(accountantService.getPaymentHistory());
    }
}
