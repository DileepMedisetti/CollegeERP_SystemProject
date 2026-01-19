package com.college.erp.service.impl;

import com.college.erp.dto.request.PaymentRequestDTO;
import com.college.erp.dto.response.PaymentHistoryDTO;
import com.college.erp.dto.response.StudentFeeDTO;
import com.college.erp.entity.Fee;
import com.college.erp.entity.Payment;
import com.college.erp.entity.Student;
import com.college.erp.repository.FeeRepository;
import com.college.erp.repository.PaymentRepository;
import com.college.erp.repository.StudentRepository;
import com.college.erp.service.AccountantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AccountantServiceImpl implements AccountantService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private FeeRepository feeRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Override
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalStudents = studentRepository.count();

        List<Fee> allFees = feeRepository.findAll();
        BigDecimal totalExpected = allFees.stream()
                .map(Fee::getTotalFee)
                .filter(val -> val != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalCollected = allFees.stream()
                .map(Fee::getPaidFee)
                .filter(val -> val != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalPending = allFees.stream()
                .map(Fee::getDueFee)
                .filter(val -> val != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        stats.put("totalStudents", totalStudents);
        stats.put("totalFeeExpected", totalExpected);
        stats.put("totalFeeCollected", totalCollected);
        stats.put("totalFeePending", totalPending);

        return stats;
    }

    @Override
    public List<StudentFeeDTO> getAllStudentFees() {
        List<Student> students = studentRepository.findAll();
        List<StudentFeeDTO> dtos = new ArrayList<>();

        for (Student s : students) {
            List<Fee> fees = feeRepository.findByStudentId(s.getId());

            // Lazy Initialization: If no fee record exists, create one strictly based on
            // department
            if (fees.isEmpty()) {
                Fee newFee = new Fee();
                newFee.setStudent(s);

                String deptCode = s.getDepartment() != null ? s.getDepartment().getCode() : "";
                BigDecimal feeAmount = getFeeForDepartment(deptCode);

                newFee.setTotalFee(feeAmount);
                newFee.setPaidFee(BigDecimal.ZERO);
                newFee.setDueFee(feeAmount);
                newFee.setStatus("PENDING");

                feeRepository.save(newFee);
                fees.add(newFee); // Add to local list for current calculation
            }

            BigDecimal paid = BigDecimal.ZERO;
            BigDecimal due = BigDecimal.ZERO;

            for (Fee f : fees) {
                paid = paid.add(f.getPaidFee());
                due = due.add(f.getDueFee());
            }

            dtos.add(new StudentFeeDTO(
                    s.getId(),
                    s.getRollNumber(),
                    s.getName(),
                    s.getDepartment() != null ? s.getDepartment().getCode() : "N/A",
                    s.getSemester(),
                    paid,
                    due));
        }
        return dtos;
    }

    @Override
    @Transactional
    public Payment recordPayment(PaymentRequestDTO paymentRequest) {
        // 1. Validate Student & Fee
        // Assuming 1 active fee record per student for simplicity or taking the latest
        List<Fee> fees = feeRepository.findByStudentId(paymentRequest.getStudentId());
        if (fees.isEmpty()) {
            throw new RuntimeException("No fee record found for student ID: " + paymentRequest.getStudentId());
        }
        Fee fee = fees.get(0); // Determine correct fee if multiple exist

        // 2. Update Fee Record
        BigDecimal newPaidAmount = fee.getPaidFee().add(paymentRequest.getAmount());

        // Validate overpayment? Optional. For now, allow it or clamp?
        // Let's strictly calculate due
        BigDecimal newDueAmount = fee.getTotalFee().subtract(newPaidAmount);
        // if (newDueAmount.compareTo(BigDecimal.ZERO) < 0) throw error?

        fee.setPaidFee(newPaidAmount);
        fee.setDueFee(newDueAmount);

        if (newDueAmount.compareTo(BigDecimal.ZERO) <= 0) {
            fee.setStatus("PAID");
        } else {
            fee.setStatus("PENDING");
        }

        feeRepository.save(fee);

        // 3. Create Payment Record
        Payment payment = new Payment();
        payment.setFee(fee);
        payment.setAmount(paymentRequest.getAmount());
        payment.setPaymentDate(LocalDate.now());
        payment.setMode(paymentRequest.getMode());
        payment.setReferenceNo(paymentRequest.getReferenceNo());

        return paymentRepository.save(payment);
    }

    @Override
    public List<PaymentHistoryDTO> getPaymentHistory() {
        List<Payment> payments = paymentRepository.findAll();
        // Sort by latest date first (naive list sort, better to do in DB)
        payments.sort((p1, p2) -> p2.getPaymentDate().compareTo(p1.getPaymentDate()));

        return payments.stream().map(p -> {
            Student s = p.getFee().getStudent();
            return new PaymentHistoryDTO(
                    p.getId(),
                    s.getName(),
                    s.getRollNumber(),
                    p.getAmount(),
                    p.getPaymentDate(),
                    p.getMode(),
                    p.getReferenceNo());
        }).collect(Collectors.toList());
    }

    private BigDecimal getFeeForDepartment(String deptCode) {
        if (deptCode == null)
            return new BigDecimal("75000.00");

        switch (deptCode.toUpperCase()) {
            case "CSE":
            case "IT":
                return new BigDecimal("150000.00");
            case "AIML":
            case "CAD":
            case "CSM":
                return new BigDecimal("125000.00");
            case "ECE":
                return new BigDecimal("100000.00");
            case "EEE":
            case "MECH":
            case "CIVIL":
                return new BigDecimal("75000.00");
            default:
                return new BigDecimal("75000.00");
        }
    }
}
