package com.college.erp.service;

import com.college.erp.entity.Attendance;
import com.college.erp.entity.Faculty;
import com.college.erp.entity.Marks;

public interface FacultyService {
    Faculty getFacultyProfile(Long userId);

    Attendance markAttendance(Attendance attendance, Long userId);

    Marks uploadMarks(Marks marks, Long userId);

    java.util.List<com.college.erp.entity.Subject> getAssignedSubjects(Long userId);

    java.util.List<com.college.erp.entity.Student> getStudentsForSubject(Long subjectId, Long userId);

    java.util.List<com.college.erp.entity.Timetable> getFacultyTimetable(Long userId);
}
