package com.college.erp.service;

import com.college.erp.entity.Attendance;
import com.college.erp.entity.Fee;
import com.college.erp.entity.Marks;
import com.college.erp.entity.Student;
import java.util.List;

public interface StudentService {
    Student getStudentProfile(Long userId);

    List<Marks> getStudentMarks(Long userId);

    List<Attendance> getStudentAttendance(Long userId);

    List<Fee> getStudentFees(Long userId);

    List<com.college.erp.entity.Timetable> getStudentTimetable(Long userId);

    String payFee(Long userId, Double amount);

    List<com.college.erp.entity.Payment> getPaymentHistory(Long userId);
}
