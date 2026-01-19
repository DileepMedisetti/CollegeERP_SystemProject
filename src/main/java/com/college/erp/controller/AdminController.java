package com.college.erp.controller;

import com.college.erp.entity.Department;
import com.college.erp.entity.Subject;
import com.college.erp.service.DepartmentService;
import com.college.erp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    @Autowired
    UserService userService;

    @Autowired
    DepartmentService departmentService;

    @Autowired
    com.college.erp.service.AdminService adminService;

    @GetMapping("/stats")
    public ResponseEntity<?> getSystemStats() {
        return ResponseEntity.ok(adminService.getSystemStats());
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/users/{id}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long id,
            @RequestBody java.util.Map<String, Boolean> payload) {
        boolean enabled = payload.get("enabled");
        return ResponseEntity.ok(userService.updateUserStatus(id, enabled));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.deleteUser(id));
    }

    @PostMapping("/departments")
    public ResponseEntity<?> createDepartment(@RequestBody Department department) {
        return ResponseEntity.ok(departmentService.createDepartment(department));
    }

    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(departmentService.getAllDepartments());
    }

    @PostMapping("/departments/{deptId}/subjects")
    public ResponseEntity<?> addSubject(@PathVariable Long deptId, @RequestBody Subject subject) {
        try {
            return ResponseEntity.ok(departmentService.addSubject(deptId, subject));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new com.college.erp.dto.response.MessageResponse(e.getMessage()));
        }
    }

    @DeleteMapping("/subjects/{id}")
    public ResponseEntity<?> deleteSubject(@PathVariable Long id) {
        departmentService.deleteSubject(id);
        return ResponseEntity.ok(new com.college.erp.dto.response.MessageResponse("Subject deleted successfully"));
    }

    @GetMapping("/departments/{deptId}/subjects")
    public ResponseEntity<List<Subject>> getSubjects(
            @PathVariable Long deptId,
            @RequestParam(required = false) Integer semester) {
        return ResponseEntity.ok(departmentService.getSubjectsByDepartmentAndSemester(deptId, semester));
    }
}
