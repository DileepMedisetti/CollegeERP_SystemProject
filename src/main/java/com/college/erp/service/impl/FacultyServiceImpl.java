package com.college.erp.service.impl;

import com.college.erp.entity.Attendance;
import com.college.erp.entity.Faculty;
import com.college.erp.entity.Marks;
import com.college.erp.repository.AttendanceRepository;
import com.college.erp.repository.FacultyRepository;
import com.college.erp.repository.MarksRepository;
import com.college.erp.service.FacultyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class FacultyServiceImpl implements FacultyService {
    @Autowired
    FacultyRepository facultyRepository;

    @Autowired
    AttendanceRepository attendanceRepository;

    @Autowired
    MarksRepository marksRepository;

    @Override
    public Faculty getFacultyProfile(Long userId) {
        return facultyRepository.findByUserId(userId).orElse(null);
    }

    @Autowired
    com.college.erp.repository.SubjectRepository subjectRepository;

    @Autowired
    com.college.erp.repository.StudentRepository studentRepository;

    @Autowired
    com.college.erp.repository.TimetableRepository timetableRepository;

    // Helper to check if faculty is authorized for a subject (either assigned
    // directly or via timetable)
    private boolean isAuthorized(Faculty faculty, com.college.erp.entity.Subject subject) {
        if (subject.getFaculty() != null && subject.getFaculty().getId().equals(faculty.getId())) {
            return true;
        }
        return timetableRepository.existsByFacultyIdAndSubjectId(faculty.getId(), subject.getId());
    }

    @Override
    public Attendance markAttendance(Attendance attendance, Long userId) {
        Faculty faculty = facultyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));
        com.college.erp.entity.Subject subject = subjectRepository.findById(attendance.getSubject().getId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        if (!isAuthorized(faculty, subject)) {
            throw new RuntimeException("Unauthorized: Subject not assigned to you (nor in your timetable).");
        }

        return attendanceRepository.save(attendance);
    }

    @Override
    public Marks uploadMarks(Marks marks, Long userId) {
        Faculty faculty = facultyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));
        com.college.erp.entity.Subject subject = subjectRepository.findById(marks.getSubject().getId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        if (!isAuthorized(faculty, subject)) {
            throw new RuntimeException("Unauthorized: Subject not assigned to you (nor in your timetable).");
        }

        return marksRepository.save(marks);
    }

    @Override
    public java.util.List<com.college.erp.entity.Subject> getAssignedSubjects(Long userId) {
        Faculty faculty = facultyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));

        // 1. Directly assigned
        java.util.List<com.college.erp.entity.Subject> directSubjects = subjectRepository
                .findByFacultyId(faculty.getId());

        // 2. Via Timetable
        java.util.List<com.college.erp.entity.Timetable> timetables = timetableRepository
                .findByFacultyId(faculty.getId());
        java.util.List<com.college.erp.entity.Subject> timetableSubjects = timetables.stream()
                .map(com.college.erp.entity.Timetable::getSubject)
                .collect(java.util.stream.Collectors.toList());

        // Merge and distinct
        java.util.Set<com.college.erp.entity.Subject> distinctSubjects = new java.util.HashSet<>(directSubjects);
        distinctSubjects.addAll(timetableSubjects);

        return new java.util.ArrayList<>(distinctSubjects);
    }

    @Override
    public java.util.List<com.college.erp.entity.Student> getStudentsForSubject(Long subjectId, Long userId) {
        Faculty faculty = facultyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));
        com.college.erp.entity.Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        if (!isAuthorized(faculty, subject)) {
            throw new RuntimeException("Unauthorized: Subject not assigned to you (nor in your timetable).");
        }

        return studentRepository.findByDepartmentAndSemester(subject.getDepartment(), subject.getSemester());
    }

    @Override
    public java.util.List<com.college.erp.entity.Timetable> getFacultyTimetable(Long userId) {
        Faculty faculty = facultyRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));
        return timetableRepository.findByFacultyId(faculty.getId());
    }
}
