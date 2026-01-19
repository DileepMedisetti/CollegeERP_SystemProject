package com.college.erp.repository;

import com.college.erp.entity.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    Optional<Faculty> findByUserId(Long userId);

    Optional<Faculty> findByUser(com.college.erp.entity.User user);

    java.util.List<Faculty> findByDepartmentAndStatus(com.college.erp.entity.Department department, String status);

    java.util.List<Faculty> findByStatus(String status);
}
