package com.college.erp.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "fees")
public class Fee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @Column(name = "total_fee")
    private BigDecimal totalFee;

    @Column(name = "paid_fee")
    private BigDecimal paidFee;

    @Column(name = "due_fee")
    private BigDecimal dueFee;

    @Column(name = "status", length = 20)
    private String status;

    public Fee() {
    }

    public Fee(Student student, BigDecimal totalFee, BigDecimal paidFee, BigDecimal dueFee, String status) {
        this.student = student;
        this.totalFee = totalFee;
        this.paidFee = paidFee;
        this.dueFee = dueFee;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public BigDecimal getTotalFee() {
        return totalFee;
    }

    public void setTotalFee(BigDecimal totalFee) {
        this.totalFee = totalFee;
    }

    public BigDecimal getPaidFee() {
        return paidFee;
    }

    public void setPaidFee(BigDecimal paidFee) {
        this.paidFee = paidFee;
    }

    public BigDecimal getDueFee() {
        return dueFee;
    }

    public void setDueFee(BigDecimal dueFee) {
        this.dueFee = dueFee;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
