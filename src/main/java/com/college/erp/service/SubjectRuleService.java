package com.college.erp.service;

import com.college.erp.entity.Department;

public interface SubjectRuleService {
    void validateSemesterSubjects(Department department, Integer semester);

    boolean isSemesterValid(Department department, Integer semester);
}
