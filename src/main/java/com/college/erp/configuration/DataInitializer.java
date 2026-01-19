package com.college.erp.configuration;

import com.college.erp.entity.Department;
import com.college.erp.entity.Faculty;
import com.college.erp.entity.Role;
import com.college.erp.entity.User;
import com.college.erp.repository.DepartmentRepository;
import com.college.erp.repository.FacultyRepository;
import com.college.erp.repository.RoleRepository;
import com.college.erp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.college.erp.entity.Fee;
import com.college.erp.repository.StudentRepository;
import com.college.erp.repository.FeeRepository;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    RoleRepository roleRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    DepartmentRepository departmentRepository;

    @Autowired
    FacultyRepository facultyRepository;

    @Autowired
    StudentRepository studentRepository;

    @Autowired
    FeeRepository feeRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // 1. Initialize Roles
        initializeRoles();

        // 2. Initialize Departments
        initializeDepartments();

        // 3. Initialize Default Users (Admin, Principal, Accountant)
        initializeDefaultUsers();

        // 4. Initialize HODs for each Department
        initializeHODs();

        // 5. Initialize Student Fees
        initializeStudentFees();
    }

    private void initializeRoles() {
        String[] roles = { "ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT", "ACCOUNTANT" };

        for (String roleName : roles) {
            if (!roleRepository.findByName(roleName).isPresent()) {
                roleRepository.save(new Role(roleName));
                System.out.println("Role created: " + roleName);
            }
        }
    }

    private void initializeDepartments() {
        // Code -> Name mapping
        String[][] depts = {
                { "CSE", "Computer Science and Engineering" },
                { "ECE", "Electronics and Communication Engineering" },
                { "EEE", "Electrical and Electronics Engineering" },
                { "MECH", "Mechanical Engineering" },
                { "CIVIL", "Civil Engineering" },
                { "IT", "Information Technology" },
                { "AIML", "Artificial Intelligence and Machine Learning" },
                { "CSM", "Computer Science and Machine Learning" },
                { "CAD", "Computer Aided Design" }
        };

        for (String[] deptData : depts) {
            String code = deptData[0];
            String name = deptData[1];
            if (!departmentRepository.findByCode(code).isPresent()) {
                Department department = new Department(name, code);
                departmentRepository.save(department);
                System.out.println("Department created: " + code);
            }
        }
    }

    private void initializeDefaultUsers() {
        createDefaultUser("admin@college.com", "admin123", "ADMIN");
        createDefaultUser("principle@college.com", "principle123", "PRINCIPAL");
        createDefaultUser("accountant@college.com", "accountant123", "ACCOUNTANT");
    }

    private void initializeHODs() {
        // For each department, ensure an HOD exists
        departmentRepository.findAll().forEach(dept -> {
            String hodEmail = dept.getCode().toLowerCase() + "hod@college.com";
            String hodPassword = dept.getCode().toLowerCase() + "hod123";

            if (!userRepository.existsByEmail(hodEmail)) {
                // 1. Create User
                User user = new User();
                user.setUsername(hodEmail);
                user.setEmail(hodEmail);
                user.setPassword(passwordEncoder.encode(hodPassword));

                Role hodRole = roleRepository.findByName("HOD")
                        .orElseThrow(() -> new RuntimeException("Error: Role HOD is not found."));

                Set<Role> roles = new HashSet<>();
                roles.add(hodRole);
                user.setRoles(roles);

                User savedUser = userRepository.save(user);

                // 2. Create Faculty Profile linked to this User & Department
                Faculty faculty = new Faculty();
                faculty.setUser(savedUser);
                faculty.setName("Head of " + dept.getName());
                faculty.setDepartment(dept);
                faculty.setDesignation("HOD");

                facultyRepository.save(faculty);
                System.out.println("HOD created for " + dept.getCode() + ": " + hodEmail);
            }
        });
    }

    private void createDefaultUser(String email, String password, String roleName) {
        if (!userRepository.existsByEmail(email)) {
            User user = new User();
            user.setUsername(email);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));

            Role role = roleRepository.findByName(roleName)
                    .orElseThrow(() -> new RuntimeException("Error: Role " + roleName + " is not found."));

            Set<Role> roles = new HashSet<>();
            roles.add(role);
            user.setRoles(roles);

            userRepository.save(user);
            System.out.println("Default user created: " + email + " with role " + roleName);
        }
    }

    private void initializeStudentFees() {
        // Enforce department-wise fee structure
        studentRepository.findAll().forEach(student -> {
            BigDecimal feeAmount = getFeeForDepartment(student.getDepartment().getCode());

            Fee fee = feeRepository.findByStudentId(student.getId())
                    .stream().findFirst().orElse(null);

            if (fee == null) {
                fee = new Fee();
                fee.setStudent(student);
                fee.setPaidFee(BigDecimal.ZERO);
            }

            // Update Fee Structure
            fee.setTotalFee(feeAmount);

            // Recalculate Due Fee
            BigDecimal paid = fee.getPaidFee() != null ? fee.getPaidFee() : BigDecimal.ZERO;
            fee.setPaidFee(paid);
            fee.setDueFee(feeAmount.subtract(paid));

            // Update Status
            if (fee.getDueFee().compareTo(BigDecimal.ZERO) <= 0) {
                fee.setStatus("PAID");
                fee.setDueFee(BigDecimal.ZERO); // No negative due
            } else {
                fee.setStatus("PENDING");
            }

            feeRepository.save(fee);
            System.out.println("Fee record updated for: " + student.getName() + " [" + student.getDepartment().getCode()
                    + " - " + feeAmount + "]");
        });
    }

    private BigDecimal getFeeForDepartment(String deptCode) {
        if (deptCode == null)
            return new BigDecimal("75000.00"); // Default fallback

        switch (deptCode.toUpperCase()) {
            case "CSE":
            case "IT":
                return new BigDecimal("150000.00");
            case "AIML":
            case "CAD":
            case "CSM":
                return new BigDecimal("125000.00");
            case "ECE":
                return new BigDecimal("100000.00");
            case "EEE":
            case "MECH":
            case "CIVIL":
                return new BigDecimal("75000.00");
            default:
                return new BigDecimal("75000.00");
        }
    }
}
