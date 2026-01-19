package com.college.erp.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PaymentHistoryDTO {
    private Long id;
    private String studentName;
    private String rollNumber;
    private BigDecimal amount;
    private LocalDate paymentDate;
    private String mode;
    private String referenceNo;

    public PaymentHistoryDTO(Long id, String studentName, String rollNumber, BigDecimal amount, LocalDate paymentDate,
            String mode, String referenceNo) {
        this.id = id;
        this.studentName = studentName;
        this.rollNumber = rollNumber;
        this.amount = amount;
        this.paymentDate = paymentDate;
        this.mode = mode;
        this.referenceNo = referenceNo;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public void setRollNumber(String rollNumber) {
        this.rollNumber = rollNumber;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public LocalDate getPaymentDate() {
        return paymentDate;
    }

    public void setPaymentDate(LocalDate paymentDate) {
        this.paymentDate = paymentDate;
    }

    public String getMode() {
        return mode;
    }

    public void setMode(String mode) {
        this.mode = mode;
    }

    public String getReferenceNo() {
        return referenceNo;
    }

    public void setReferenceNo(String referenceNo) {
        this.referenceNo = referenceNo;
    }
}
