package com.college.erp.controller;

import com.college.erp.entity.Faculty;
import com.college.erp.repository.FacultyRepository;
import com.college.erp.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hod")
@PreAuthorize("hasRole('HOD')")
public class HodController {

        @Autowired
        FacultyRepository facultyRepository;

        @GetMapping("/faculty/pending")
        public ResponseEntity<List<Faculty>> getPendingFaculty(@AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<Faculty> pendingFaculty = facultyRepository.findByDepartmentAndStatus(hod.getDepartment(),
                                "PENDING");
                return ResponseEntity.ok(pendingFaculty);
        }

        @GetMapping("/faculty")
        public ResponseEntity<List<Faculty>> getDepartmentFaculty(
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<Faculty> faculty = facultyRepository.findByDepartmentAndStatus(hod.getDepartment(), "APPROVED");
                return ResponseEntity.ok(faculty);
        }

        @PostMapping("/faculty/approve/{facultyId}")
        public ResponseEntity<?> approveFaculty(@PathVariable Long facultyId,
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                Faculty faculty = facultyRepository.findById(facultyId)
                                .orElseThrow(() -> new RuntimeException("Error: Faculty not found."));

                if (!faculty.getDepartment().getId().equals(hod.getDepartment().getId())) {
                        return ResponseEntity.badRequest()
                                        .body("Error: You can only approve faculty from your own department.");
                }

                faculty.setStatus("APPROVED");
                facultyRepository.save(faculty);

                return ResponseEntity.ok("Faculty approved successfully!");
        }

        @PostMapping("/faculty/reject/{facultyId}")
        public ResponseEntity<?> rejectFaculty(@PathVariable Long facultyId,
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                Faculty faculty = facultyRepository.findById(facultyId)
                                .orElseThrow(() -> new RuntimeException("Error: Faculty not found."));

                if (!faculty.getDepartment().getId().equals(hod.getDepartment().getId())) {
                        return ResponseEntity.badRequest()
                                        .body("Error: You can only reject faculty from your own department.");
                }

                faculty.setStatus("REJECTED");
                facultyRepository.save(faculty);

                return ResponseEntity.ok("Faculty rejected successfully!");
        }

        // --- Stats ---
        @Autowired
        com.college.erp.repository.StudentRepository studentRepository;

        @Autowired
        com.college.erp.service.SubjectService subjectService;

        @Autowired
        com.college.erp.repository.FeeRepository feeRepository;

        @Autowired
        com.college.erp.repository.TimetableRepository timetableRepository;

        @Autowired
        com.college.erp.repository.DepartmentRepository departmentRepository;

        @GetMapping("/stats")
        public ResponseEntity<?> getHodStats(@AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<com.college.erp.entity.Student> students = studentRepository.findByDepartment(hod.getDepartment());
                long totalStudents = students.size();

                List<Faculty> faculty = facultyRepository.findByDepartmentAndStatus(hod.getDepartment(), "APPROVED");
                long totalFaculty = faculty.size();

                return ResponseEntity.ok(java.util.Map.of(
                                "totalStudents", totalStudents,
                                "totalFaculty", totalFaculty));
        }

        // --- Subjects ---

        @GetMapping("/subjects")
        public ResponseEntity<List<com.college.erp.entity.Subject>> getSubjects(
                        @AuthenticationPrincipal UserDetailsImpl userDetails,
                        @RequestParam(required = false) Integer semester) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<com.college.erp.entity.Subject> subjects = subjectService
                                .getSubjectsByDepartment(hod.getDepartment(), semester);
                System.out.println("DEBUG: getSubjects for Dept ID " + hod.getDepartment().getId() +
                                ", Semester: " + semester +
                                " -> Found: " + subjects.size());
                return ResponseEntity.ok(subjects);
        }

        @Autowired
        private com.college.erp.service.SubjectRuleService subjectRuleService;

        @PostMapping("/subjects")
        public ResponseEntity<?> createSubject(@RequestBody com.college.erp.entity.Subject subject,
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));
                return ResponseEntity.ok(subjectService.createSubject(subject, hod.getDepartment()));
        }

        @PutMapping("/subjects/{subjectId}/assign/{facultyId}")
        public ResponseEntity<?> assignFacultyToSubject(@PathVariable Long subjectId, @PathVariable Long facultyId,
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                com.college.erp.entity.Subject subject = subjectRepository.findById(subjectId)
                                .orElseThrow(() -> new RuntimeException("Subject not found"));

                // STRICT VALIDATION: Check rule before assigning (optional, but good
                // governance)
                // We check the semester of the subject being assigned
                if (subject.getSemester() != null) {
                        subjectRuleService.validateSemesterSubjects(hod.getDepartment(), subject.getSemester());
                }

                return ResponseEntity
                                .ok(subjectService.assignFacultyToSubject(subjectId, facultyId, hod.getDepartment()));
        }

        @Autowired
        com.college.erp.repository.SubjectRepository subjectRepository;

        // --- Timetable ---
        @PostMapping("/timetable")
        public ResponseEntity<?> createTimetable(@RequestBody com.college.erp.entity.Timetable timetable,
                        @AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                // STRICT VALIDATION: Check minimum subjects before allowing timetable creation
                subjectRuleService.validateSemesterSubjects(hod.getDepartment(), timetable.getSemester());

                timetable.setDepartment(hod.getDepartment());
                timetableRepository.save(timetable);
                return ResponseEntity.ok("Timetable entry created!");
        }

        // --- Student Monitoring ---
        @GetMapping("/students/fees")
        public ResponseEntity<?> getStudentFees(@AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<com.college.erp.entity.Student> students = studentRepository.findByDepartment(hod.getDepartment());

                List<java.util.Map<String, Object>> feeData = new java.util.ArrayList<>();
                for (com.college.erp.entity.Student s : students) {
                        List<com.college.erp.entity.Fee> fees = feeRepository.findByStudentId(s.getId());
                        if (!fees.isEmpty()) {
                                feeData.add(java.util.Map.of(
                                                "studentName", s.getName(),
                                                "rollNumber", s.getRollNumber(),
                                                "totalFee", fees.get(0).getTotalFee(),
                                                "paidFee", fees.get(0).getPaidFee(),
                                                "dueFee", fees.get(0).getDueFee(),
                                                "status",
                                                fees.get(0).getDueFee().compareTo(java.math.BigDecimal.ZERO) > 0
                                                                ? "PENDING"
                                                                : "PAID"));
                        }
                }
                return ResponseEntity.ok(feeData);
        }

        @Autowired
        com.college.erp.repository.MarksRepository marksRepository;

        @GetMapping("/students/results")
        public ResponseEntity<?> getStudentResults(@AuthenticationPrincipal UserDetailsImpl userDetails) {
                Faculty hod = facultyRepository.findByUserId(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: HOD Profile not found."));

                List<com.college.erp.entity.Student> students = studentRepository.findByDepartment(hod.getDepartment());

                List<java.util.Map<String, Object>> resultData = new java.util.ArrayList<>();
                for (com.college.erp.entity.Student s : students) {
                        List<com.college.erp.entity.Marks> marksList = marksRepository.findByStudentId(s.getId());
                        long backlogs = marksList.stream()
                                        .filter(m -> (m.getExternalMarks() != null && m.getExternalMarks() < 35) ||
                                                        (m.getInternalMarks() != null && m.getInternalMarks() < 15))
                                        .count();

                        boolean isFail = marksList.stream().anyMatch(m -> m.getTotal() < 50);

                        if (!marksList.isEmpty()) {
                                resultData.add(java.util.Map.of(
                                                "studentName", s.getName(),
                                                "rollNumber", s.getRollNumber(),
                                                "semester", s.getSemester() != null ? s.getSemester() : "N/A",
                                                "result", isFail ? "FAIL" : "PASS",
                                                "backlogs", backlogs));
                        }
                }
                return ResponseEntity.ok(resultData);
        }
}
