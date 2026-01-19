package com.college.erp.service;

import com.college.erp.entity.Department;
import com.college.erp.entity.Subject;
import java.util.List;

public interface DepartmentService {
    Department createDepartment(Department department);

    List<Department> getAllDepartments();

    Subject addSubject(Long departmentId, Subject subject);

    void deleteSubject(Long subjectId);

    List<Subject> getSubjectsByDepartmentAndSemester(Long departmentId, Integer semester);
}
