package com.college.erp.service.impl;

import com.college.erp.entity.Department;
import com.college.erp.repository.SubjectRepository;
import com.college.erp.service.SubjectRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SubjectRuleServiceImpl implements SubjectRuleService {

    @Autowired
    private SubjectRepository subjectRepository;

    private static final int MIN_SUBJECTS_PER_SEMESTER = 5;

    @Override
    public void validateSemesterSubjects(Department department, Integer semester) {
        if (!isSemesterValid(department, semester)) {
            long count = countSubjects(department, semester);
            throw new RuntimeException("Academic Governance Violation: Semester " + semester +
                    " has only " + count + " subjects. Minimum " + MIN_SUBJECTS_PER_SEMESTER +
                    " subjects required to proceed with this action.");
        }
    }

    @Override
    public boolean isSemesterValid(Department department, Integer semester) {
        return countSubjects(department, semester) >= MIN_SUBJECTS_PER_SEMESTER;
    }

    private long countSubjects(Department department, Integer semester) {
        // We need to fetch all and filter because repository might not have specific
        // count method yet
        // Optimally we should add countByDepartmentAndSemester to repository, but
        // filtering list is fine for now
        return subjectRepository.findByDepartmentIdAndSemester(department.getId(), semester).size();
    }
}
