package com.college.erp.service.impl;

import com.college.erp.entity.*;
import com.college.erp.repository.*;
import com.college.erp.service.PrincipalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
public class PrincipalServiceImpl implements PrincipalService {

    @Autowired
    StudentRepository studentRepository;

    @Autowired
    FacultyRepository facultyRepository;

    @Autowired
    FeeRepository feeRepository;

    @Autowired
    MarksRepository marksRepository;

    @Autowired
    DepartmentRepository departmentRepository;

    @Autowired
    TimetableRepository timetableRepository;

    @Override
    public Map<String, Object> getInstitutionStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalStudents = studentRepository.count();
        long totalFaculty = facultyRepository.count();

        List<Fee> allFees = feeRepository.findAll();
        BigDecimal totalCollected = allFees.stream()
                .map(Fee::getPaidFee)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalPending = allFees.stream()
                .map(Fee::getDueFee)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Pass/Fail Percentage Calculation based on Marks
        List<Marks> allMarks = marksRepository.findAll();
        long totalMarks = allMarks.size();

        long passedMarksCount = allMarks.stream()
                .filter(m -> (m.getTotal() != null && m.getTotal() >= 40)) // Assuming 40 is pass
                .count();
        long failedMarksCount = totalMarks - passedMarksCount;

        double passPercentage = 0.0;
        double failPercentage = 0.0;

        if (totalMarks > 0) {
            passPercentage = ((double) passedMarksCount / totalMarks) * 100;
            failPercentage = ((double) failedMarksCount / totalMarks) * 100;
        }

        stats.put("totalStudents", totalStudents);
        stats.put("totalFaculty", totalFaculty);
        stats.put("totalCollected", totalCollected);
        stats.put("totalPending", totalPending);
        stats.put("overallPassPercentage", Math.round(passPercentage * 100.0) / 100.0);
        stats.put("overallFailPercentage", Math.round(failPercentage * 100.0) / 100.0);

        // Count total backlogs (failed marks)
        stats.put("totalBacklogs", failedMarksCount);

        return stats;
    }

    @Override
    public List<Map<String, Object>> getDepartmentAcademicStats() {
        List<Map<String, Object>> deptStats = new ArrayList<>();
        List<Department> departments = departmentRepository.findAll();

        for (Department dept : departments) {
            Map<String, Object> map = new HashMap<>();
            map.put("departmentName", dept.getName());
            map.put("departmentCode", dept.getCode());

            // Get students of this dept
            List<Student> students = studentRepository.findByDepartment(dept);
            map.put("totalStudents", students.size());

            // Get marks for these students
            // Ideally we'd have marksRepository.findByStudentDepartment... but manual for
            // now

            // This is n+1 but dataset is small.
            long passCount = 0;
            long failCount = 0;

            for (Student s : students) {
                List<Marks> marks = marksRepository.findByStudentId(s.getId());
                for (Marks m : marks) {
                    if (m.getTotal() != null && m.getTotal() >= 40)
                        passCount++;
                    else
                        failCount++;
                }
            }

            map.put("passCount", passCount);
            map.put("failCount", failCount); // Backlogs

            double passPerc = 0;
            if ((passCount + failCount) > 0) {
                passPerc = ((double) passCount / (passCount + failCount)) * 100;
            }
            map.put("passPercentage", Math.round(passPerc * 100.0) / 100.0);

            deptStats.add(map);
        }
        return deptStats;
    }

    @Override
    public List<Map<String, Object>> getDepartmentFeeStats() {
        List<Map<String, Object>> feeStats = new ArrayList<>();
        List<Department> departments = departmentRepository.findAll();

        for (Department dept : departments) {
            Map<String, Object> map = new HashMap<>();
            map.put("departmentName", dept.getName());

            List<Student> students = studentRepository.findByDepartment(dept);

            BigDecimal collected = BigDecimal.ZERO;
            BigDecimal pending = BigDecimal.ZERO;
            BigDecimal expected = BigDecimal.ZERO;

            for (Student s : students) {
                List<Fee> fees = feeRepository.findByStudentId(s.getId());
                for (Fee f : fees) {
                    collected = collected.add(f.getPaidFee());
                    pending = pending.add(f.getDueFee());
                    expected = expected.add(f.getTotalFee());
                }
            }

            map.put("totalFeeExpected", expected);
            map.put("totalFeeCollected", collected);
            map.put("totalPendingAmount", pending);

            // Status derivation
            if (pending.compareTo(new BigDecimal("1000")) > 0) { // Arbitrary threshold
                map.put("status", "Attention Required");
            } else {
                map.put("status", "Good");
            }

            feeStats.add(map);
        }
        return feeStats;
    }

    @Override
    public List<com.college.erp.dto.response.StudentFeeDTO> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        List<com.college.erp.dto.response.StudentFeeDTO> dtos = new ArrayList<>();

        for (Student s : students) {
            List<Fee> fees = feeRepository.findByStudentId(s.getId());

            // Lazy Initialization: If no fee record exists, create one strictly based on
            // department
            if (fees.isEmpty()) {
                Fee newFee = new Fee();
                newFee.setStudent(s);

                String deptCode = s.getDepartment() != null ? s.getDepartment().getCode() : "";
                BigDecimal feeAmount = getFeeForDepartment(deptCode);

                newFee.setTotalFee(feeAmount);
                newFee.setPaidFee(BigDecimal.ZERO);
                newFee.setDueFee(feeAmount);
                newFee.setStatus("PENDING");

                feeRepository.save(newFee);
                fees.add(newFee);
            }

            BigDecimal paid = BigDecimal.ZERO;
            BigDecimal due = BigDecimal.ZERO;

            for (Fee f : fees) {
                paid = paid.add(f.getPaidFee());
                due = due.add(f.getDueFee());
            }

            dtos.add(new com.college.erp.dto.response.StudentFeeDTO(
                    s.getId(),
                    s.getRollNumber(),
                    s.getName(),
                    s.getDepartment() != null ? s.getDepartment().getCode() : "N/A",
                    s.getSemester(),
                    paid,
                    due));
        }
        return dtos;
    }

    private BigDecimal getFeeForDepartment(String deptCode) {
        if (deptCode == null)
            return new BigDecimal("75000.00");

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

    @Override
    public List<Timetable> getTimetable(Long departmentId, Integer semester) {
        if (departmentId == null) {
            return timetableRepository.findAll();
        }
        return timetableRepository.findByDepartmentIdAndSemester(departmentId, semester);
    }
}
