package com.college.erp.service.impl;

import com.college.erp.entity.Attendance;
import com.college.erp.entity.Fee;
import com.college.erp.entity.Marks;
import com.college.erp.entity.Student;
import com.college.erp.repository.AttendanceRepository;
import com.college.erp.repository.FeeRepository;
import com.college.erp.repository.MarksRepository;
import com.college.erp.repository.PaymentRepository;
import com.college.erp.repository.StudentRepository;
import com.college.erp.repository.TimetableRepository;
import com.college.erp.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class StudentServiceImpl implements StudentService {
    @Autowired
    StudentRepository studentRepository;

    @Autowired
    MarksRepository marksRepository;

    @Autowired
    AttendanceRepository attendanceRepository;

    @Autowired
    FeeRepository feeRepository;

    @Autowired
    PaymentRepository paymentRepository;

    @Autowired
    TimetableRepository timetableRepository;

    private Long getStudentIdByUserId(Long userId) {
        Optional<Student> student = studentRepository.findByUserId(userId);
        return student.map(Student::getId).orElse(null);
    }

    @Override
    public Student getStudentProfile(Long userId) {
        return studentRepository.findByUserId(userId).orElse(null);
    }

    @Override
    public List<Marks> getStudentMarks(Long userId) {
        Long studentId = getStudentIdByUserId(userId);
        if (studentId != null) {
            return marksRepository.findByStudentId(studentId);
        }
        return Collections.emptyList();
    }

    @Override
    public List<Attendance> getStudentAttendance(Long userId) {
        Long studentId = getStudentIdByUserId(userId);
        if (studentId != null) {
            return attendanceRepository.findByStudentId(studentId);
        }
        return Collections.emptyList();
    }

    @Override
    public List<Fee> getStudentFees(Long userId) {
        Long studentId = getStudentIdByUserId(userId);
        if (studentId != null) {
            return feeRepository.findByStudentId(studentId);
        }
        return Collections.emptyList();
    }

    @Override
    public List<com.college.erp.entity.Timetable> getStudentTimetable(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return timetableRepository.findByDepartmentAndSemester(student.getDepartment(), student.getSemester());
    }

    @Override
    @org.springframework.transaction.annotation.Transactional
    public String payFee(Long userId, Double amount) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Find existing fee record
        List<Fee> fees = feeRepository.findByStudentId(student.getId());
        if (fees.isEmpty()) {
            throw new RuntimeException("No fee record found for student.");
        }
        Fee fee = fees.get(0);

        // Convert Double to BigDecimal
        java.math.BigDecimal amountBD = java.math.BigDecimal.valueOf(amount);

        // Update fee
        fee.setPaidFee(fee.getPaidFee().add(amountBD));
        fee.setDueFee(fee.getTotalFee().subtract(fee.getPaidFee()));
        feeRepository.save(fee);

        // Record Payment
        com.college.erp.entity.Payment payment = new com.college.erp.entity.Payment();
        payment.setFee(fee);
        payment.setAmount(amountBD);
        payment.setPaymentDate(java.time.LocalDate.now());
        payment.setMode("ONLINE");
        paymentRepository.save(payment);

        return "Payment Successful";
    }

    @Override
    public List<com.college.erp.entity.Payment> getPaymentHistory(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Assuming we want all payments for any of the student's fee records
        // Or directly by Student if Payment had a Student link.
        // Current Payment entity links to Fee. Fee links to Student.
        // So we need to find payments for fees satisfying fee.student = student

        List<Fee> fees = feeRepository.findByStudentId(student.getId());
        if (fees.isEmpty())
            return Collections.emptyList();

        // For simplicity, let's assuming we collect payments for all fees
        List<com.college.erp.entity.Payment> allPayments = new java.util.ArrayList<>();
        for (Fee fee : fees) {
            allPayments.addAll(paymentRepository.findByFeeId(fee.getId()));
        }
        return allPayments;
    }
}
