package com.college.erp.service;

import com.college.erp.dto.request.PaymentRequestDTO;
import com.college.erp.dto.response.PaymentHistoryDTO;
import com.college.erp.dto.response.StudentFeeDTO;
import com.college.erp.entity.Payment;

import java.util.List;
import java.util.Map;

public interface AccountantService {
    // Dashboard Stats
    Map<String, Object> getDashboardStats();

    // Student Fees Management
    List<StudentFeeDTO> getAllStudentFees();

    // Record Payment
    Payment recordPayment(PaymentRequestDTO paymentRequest);

    // Payment History
    List<PaymentHistoryDTO> getPaymentHistory();
}
