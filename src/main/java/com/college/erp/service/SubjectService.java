package com.college.erp.service;

import com.college.erp.entity.Subject;
import com.college.erp.entity.Department;
import java.util.List;

public interface SubjectService {
    List<Subject> getSubjectsByDepartment(Department department);

    List<Subject> getSubjectsByDepartment(Department department, Integer semester);

    void initSubjectsForDepartment(Department department);

    Subject createSubject(Subject subject, Department department);

    Subject assignFacultyToSubject(Long subjectId, Long facultyId, Department department);
}
