package com.college.erp.repository;

import com.college.erp.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findByDepartment(com.college.erp.entity.Department department);

    @org.springframework.data.jpa.repository.Query("SELECT s FROM Subject s WHERE s.department.id = :departmentId")
    List<Subject> findByDepartmentId(Long departmentId);

    List<Subject> findByFacultyId(Long facultyId);

    boolean existsByCode(String code);

    List<Subject> findByDepartmentIdAndSemester(Long departmentId, Integer semester);

    long countByDepartmentIdAndSemester(Long departmentId, Integer semester);
}
