package com.college.erp.service.impl;

import com.college.erp.entity.Department;
import com.college.erp.entity.Faculty;
import com.college.erp.entity.Subject;
import com.college.erp.repository.FacultyRepository;
import com.college.erp.repository.SubjectRepository;
import com.college.erp.service.SubjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubjectServiceImpl implements SubjectService {

    @Autowired
    SubjectRepository subjectRepository;

    @Autowired
    FacultyRepository facultyRepository;

    @Override
    public List<Subject> getSubjectsByDepartment(Department department) {
        return subjectRepository.findByDepartmentId(department.getId());
    }

    @Override
    public List<Subject> getSubjectsByDepartment(Department department, Integer semester) {
        if (semester != null) {
            return subjectRepository.findByDepartmentIdAndSemester(department.getId(), semester);
        }
        return subjectRepository.findByDepartmentId(department.getId());
    }

    @Override
    public void initSubjectsForDepartment(Department department) {
        if (subjectRepository.findByDepartment(department).isEmpty()) {
            List<Subject> sampleSubjects = java.util.Arrays.asList(
                    new Subject("Artificial Intelligence", "AI-101", department, null, 5),
                    new Subject("Machine Learning", "ML-201", department, null, 6),
                    new Subject("Data Structures", "CS-301", department, null, 3),
                    new Subject("Web Development", "WD-401", department, null, 4),
                    new Subject("Database Management", "DB-501", department, null, 4),
                    new Subject("Cloud Computing", "CC-601", department, null, 7));
            subjectRepository.saveAll(sampleSubjects);
        }
    }

    @Override
    public Subject createSubject(Subject subject, Department department) {
        subject.setDepartment(department);
        return subjectRepository.save(subject);
    }

    @Override
    public Subject assignFacultyToSubject(Long subjectId, Long facultyId, Department department) {
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        if (!subject.getDepartment().getId().equals(department.getId())) {
            throw new RuntimeException("Subject does not belong to your department");
        }

        Faculty faculty = facultyRepository.findById(facultyId)
                .orElseThrow(() -> new RuntimeException("Faculty not found"));

        if (!faculty.getDepartment().getId().equals(department.getId())) {
            throw new RuntimeException("Faculty does not belong to your department");
        }

        subject.setFaculty(faculty);
        return subjectRepository.save(subject);
    }
}
