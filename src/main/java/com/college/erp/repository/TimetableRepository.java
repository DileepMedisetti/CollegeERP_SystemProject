package com.college.erp.repository;

import com.college.erp.entity.Timetable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimetableRepository extends JpaRepository<Timetable, Long> {
    java.util.List<Timetable> findByDepartmentAndSemester(com.college.erp.entity.Department department,
            Integer semester);

    List<Timetable> findByDepartmentIdAndSemester(Long departmentId, Integer semester);

    List<Timetable> findByFacultyId(Long facultyId);

    boolean existsByFacultyIdAndSubjectId(Long facultyId, Long subjectId);
}
