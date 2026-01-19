package com.college.erp.dto.response;

import java.math.BigDecimal;

public class StudentFeeDTO {
    private Long id;
    private String rollNumber;
    private String name;
    private String departmentCode;
    private Integer semester;
    private BigDecimal paidAmount;
    private BigDecimal dueAmount;
    private String feeStatus; // "PAID", "PENDING"

    public StudentFeeDTO(Long id, String rollNumber, String name, String departmentCode, Integer semester,
            BigDecimal paidAmount, BigDecimal dueAmount) {
        this.id = id;
        this.rollNumber = rollNumber;
        this.name = name;
        this.departmentCode = departmentCode;
        this.semester = semester;
        this.paidAmount = paidAmount;
        this.dueAmount = dueAmount;
        this.feeStatus = (dueAmount.compareTo(BigDecimal.ZERO) > 0) ? "PENDING" : "PAID";
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public void setRollNumber(String rollNumber) {
        this.rollNumber = rollNumber;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDepartmentCode() {
        return departmentCode;
    }

    public void setDepartmentCode(String departmentCode) {
        this.departmentCode = departmentCode;
    }

    public Integer getSemester() {
        return semester;
    }

    public void setSemester(Integer semester) {
        this.semester = semester;
    }

    public BigDecimal getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(BigDecimal paidAmount) {
        this.paidAmount = paidAmount;
    }

    public BigDecimal getDueAmount() {
        return dueAmount;
    }

    public void setDueAmount(BigDecimal dueAmount) {
        this.dueAmount = dueAmount;
    }

    public String getFeeStatus() {
        return feeStatus;
    }

    public void setFeeStatus(String feeStatus) {
        this.feeStatus = feeStatus;
    }
}
