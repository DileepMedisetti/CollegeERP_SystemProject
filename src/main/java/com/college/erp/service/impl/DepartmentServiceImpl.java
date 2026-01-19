package com.college.erp.service.impl;

import com.college.erp.entity.Department;
import com.college.erp.entity.Subject;
import com.college.erp.repository.DepartmentRepository;
import com.college.erp.repository.SubjectRepository;
import com.college.erp.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DepartmentServiceImpl implements DepartmentService {
    @Autowired
    DepartmentRepository departmentRepository;

    @Autowired
    SubjectRepository subjectRepository;

    @Override
    public Department createDepartment(Department department) {
        return departmentRepository.save(department);
    }

    @Override
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @Override
    public Subject addSubject(Long departmentId, Subject subject) {
        Department dept = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Error: Department not found."));

        if (subjectRepository.existsByCode(subject.getCode())) {
            throw new RuntimeException("Error: Subject Code '" + subject.getCode() + "' already exists.");
        }

        subject.setDepartment(dept);
        return subjectRepository.save(subject);
    }

    @Override
    public void deleteSubject(Long subjectId) {
        subjectRepository.deleteById(subjectId);
    }

    @Override
    public List<Subject> getSubjectsByDepartmentAndSemester(Long departmentId, Integer semester) {
        if (semester != null) {
            return subjectRepository.findByDepartmentIdAndSemester(departmentId, semester);
        }
        return subjectRepository.findByDepartmentId(departmentId);
    }
}
