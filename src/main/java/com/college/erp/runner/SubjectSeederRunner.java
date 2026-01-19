package com.college.erp.runner;

import com.college.erp.entity.Department;
import com.college.erp.entity.Subject;
import com.college.erp.repository.DepartmentRepository;
import com.college.erp.repository.SubjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.*;

@Component
public class SubjectSeederRunner implements CommandLineRunner {

        @Autowired
        private DepartmentRepository departmentRepository;

        @Autowired
        private SubjectRepository subjectRepository;

        private static final Map<String, Map<Integer, List<String>>> CURRICULUM = new HashMap<>();

        static {
                // CSE
                registerCurriculum("CSE", "Computer Science & Engineering",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Programming in C", "Engineering Physics",
                                                "Basic Electrical Engineering", "Engineering Graphics"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Data Structures",
                                                "Object Oriented Programming",
                                                "Digital Logic Design", "Environmental Science"),
                                3,
                                Arrays.asList("Database Management Systems", "Operating Systems", "Computer Networks",
                                                "Software Engineering", "Probability & Statistics"),
                                4,
                                Arrays.asList("Design & Analysis of Algorithms", "Java Programming", "Compiler Design",
                                                "Web Technologies", "Computer Organization"),
                                5,
                                Arrays.asList("Machine Learning", "Cloud Computing", "Information Security",
                                                "Artificial Intelligence",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Big Data Analytics", "DevOps", "Distributed Systems", "Data Science",
                                                "Elective-II"),
                                7,
                                Arrays.asList("Internet of Things", "Blockchain Technology",
                                                "Mobile Application Development",
                                                "Elective-III", "Project-I"),
                                8, Arrays.asList("Major Project", "Internship", "Seminar", "Professional Ethics",
                                                "Elective-IV"));

                // IT
                registerCurriculum("IT", "Information Technology",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Programming in C", "Engineering Physics",
                                                "Engineering Graphics", "Basic Electronics"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Data Structures",
                                                "Object Oriented Programming",
                                                "Digital Logic Design", "Environmental Science"),
                                3,
                                Arrays.asList("DBMS", "Operating Systems", "Computer Networks", "Software Engineering",
                                                "Probability & Statistics"),
                                4,
                                Arrays.asList("Web Technologies", "Java Programming", "Data Warehousing",
                                                "Computer Organization",
                                                "Algorithms"),
                                5,
                                Arrays.asList("Cloud Computing", "Information Security", "Machine Learning",
                                                "Web Services",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Big Data Analytics", "DevOps", "Distributed Systems", "Data Science",
                                                "Elective-II"),
                                7,
                                Arrays.asList("Mobile Computing", "IoT", "Software Testing", "Elective-III",
                                                "Project-I"),
                                8, Arrays.asList("Major Project", "Internship", "Seminar", "Professional Ethics",
                                                "Elective-IV"));

                // AIML
                registerCurriculum("AIML", "Artificial Intelligence & Machine Learning",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Programming in C", "Engineering Physics",
                                                "Engineering Graphics", "Basic Electrical Engineering"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Python Programming", "Data Structures",
                                                "Discrete Mathematics", "Environmental Science"),
                                3,
                                Arrays.asList("Linear Algebra", "Probability & Statistics", "DBMS", "Operating Systems",
                                                "Artificial Intelligence"),
                                4,
                                Arrays.asList("Machine Learning", "Deep Learning", "Data Mining", "Algorithms",
                                                "Java Programming"),
                                5,
                                Arrays.asList("Natural Language Processing", "Computer Vision", "Cloud Computing",
                                                "Big Data Analytics",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Reinforcement Learning", "AI Ethics", "MLOps", "Distributed Systems",
                                                "Elective-II"),
                                7,
                                Arrays.asList("Advanced AI Systems", "Intelligent Agents", "IoT with AI",
                                                "Elective-III", "Project-I"),
                                8, Arrays.asList("Major Project", "Internship", "Seminar", "Professional Ethics",
                                                "Elective-IV"));

                // CSM
                registerCurriculum("CSM", "Computer Science & Management",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Programming in C", "Engineering Physics",
                                                "Business Fundamentals", "Engineering Graphics"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Data Structures",
                                                "Object Oriented Programming",
                                                "Principles of Management", "Environmental Science"),
                                3,
                                Arrays.asList("DBMS", "Operating Systems", "Software Engineering", "Business Economics",
                                                "Probability & Statistics"),
                                4,
                                Arrays.asList("Web Technologies", "Java Programming", "Management Information Systems",
                                                "Algorithms",
                                                "Computer Organization"),
                                5,
                                Arrays.asList("Project Management", "Cloud Computing", "Information Security",
                                                "Business Analytics",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Entrepreneurship", "Data Science", "DevOps", "Distributed Systems",
                                                "Elective-II"),
                                7, Arrays.asList("Strategic Management", "IT Governance", "Elective-III", "Project-I"),
                                8, Arrays.asList("Major Project", "Internship", "Professional Ethics", "Elective-IV",
                                                "Case Studies") // Added
                                                                // Case
                                                                // Studies
                                                                // to
                                                                // ensure
                                                                // 5+
                );

                // ECE
                registerCurriculum("ECE", "Electronics & Communication Engineering",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Engineering Physics",
                                                "Basic Electrical Engineering",
                                                "Programming in C", "Engineering Graphics"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Electronic Devices", "Network Theory",
                                                "Digital Logic Design", "Signals & Systems"),
                                3,
                                Arrays.asList("Analog Electronics", "Control Systems", "Electromagnetic Theory",
                                                "Microprocessors",
                                                "Communication Systems-I"),
                                4,
                                Arrays.asList("Communication Systems-II", "VLSI Design", "Digital Signal Processing",
                                                "Embedded Systems", "Linear IC Applications"),
                                5,
                                Arrays.asList("Microwave Engineering", "Antenna & Wave Propagation",
                                                "Optical Communication",
                                                "Wireless Communication", "Elective-I"),
                                6,
                                Arrays.asList("IoT Systems", "Satellite Communication", "Radar Systems", "Elective-II",
                                                "Mini Project"),
                                7,
                                Arrays.asList("Advanced Communication Systems", "Image Processing", "Elective-III",
                                                "Project-I",
                                                "Seminar"),
                                8, Arrays.asList("Major Project", "Internship", "Professional Ethics", "Elective-IV",
                                                "Technical Documentation"));

                // EEE
                registerCurriculum("EEE", "Electrical & Electronics Engineering",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Engineering Physics",
                                                "Basic Electrical Engineering",
                                                "Engineering Graphics", "Programming in C"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Electrical Circuits", "Electronic Devices",
                                                "Digital Logic Design", "Environmental Science"),
                                3,
                                Arrays.asList("Electrical Machines-I", "Power Systems-I", "Control Systems",
                                                "Measurements & Instrumentation", "Signals & Systems"),
                                4,
                                Arrays.asList("Electrical Machines-II", "Power Electronics", "Power Systems-II",
                                                "Microcontrollers",
                                                "Renewable Energy Systems"),
                                5,
                                Arrays.asList("High Voltage Engineering", "Electrical Drives", "Smart Grid Technology",
                                                "Utilization of Electrical Energy", "Elective-I"),
                                6,
                                Arrays.asList("Electric Vehicles", "FACTS", "Industrial Automation", "Elective-II",
                                                "Mini Project"),
                                7,
                                Arrays.asList("Advanced Power Systems", "Energy Management", "Elective-III",
                                                "Project-I", "Seminar"),
                                8,
                                Arrays.asList("Major Project", "Internship", "Professional Ethics", "Elective-IV",
                                                "Technical Report"));

                // MECH
                registerCurriculum("MECH", "Mechanical Engineering",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Engineering Physics",
                                                "Engineering Graphics",
                                                "Basic Electrical Engineering", "Workshop Practice"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Engineering Chemistry",
                                                "Strength of Materials-I",
                                                "Manufacturing Processes-I", "Environmental Science"),
                                3,
                                Arrays.asList("Strength of Materials-II", "Thermodynamics-I", "Fluid Mechanics",
                                                "Manufacturing Processes-II", "Materials Science"),
                                4,
                                Arrays.asList("Thermodynamics-II", "Heat Transfer", "Machine Design-I",
                                                "Dynamics of Machinery", "CAD"),
                                5,
                                Arrays.asList("Machine Design-II", "IC Engines", "Metrology", "Mechatronics",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Refrigeration & Air Conditioning", "Finite Element Methods", "Robotics",
                                                "Elective-II",
                                                "Mini Project"),
                                7,
                                Arrays.asList("Industrial Engineering", "Automobile Engineering", "Elective-III",
                                                "Project-I",
                                                "Seminar"),
                                8, Arrays.asList("Major Project", "Internship", "Professional Ethics", "Elective-IV",
                                                "Technical Documentation"));

                // CIVIL
                registerCurriculum("CIVIL", "Civil Engineering",
                                1,
                                Arrays.asList("Engineering Mathematics-I", "Engineering Physics",
                                                "Engineering Graphics",
                                                "Basic Electrical Engineering", "Engineering Mechanics"),
                                2,
                                Arrays.asList("Engineering Mathematics-II", "Engineering Chemistry",
                                                "Strength of Materials",
                                                "Surveying-I", "Environmental Science"),
                                3,
                                Arrays.asList("Structural Analysis-I", "Building Materials", "Fluid Mechanics",
                                                "Surveying-II",
                                                "Geology"),
                                4,
                                Arrays.asList("Structural Analysis-II", "Concrete Technology",
                                                "Geotechnical Engineering-I",
                                                "Transportation Engineering-I", "Environmental Engineering-I"),
                                5,
                                Arrays.asList("Design of RCC Structures", "Geotechnical Engineering-II",
                                                "Transportation Engineering-II", "Environmental Engineering-II",
                                                "Elective-I"),
                                6,
                                Arrays.asList("Steel Structures", "Construction Planning & Management",
                                                "Remote Sensing & GIS",
                                                "Elective-II", "Mini Project"),
                                7,
                                Arrays.asList("Advanced Structural Design", "Earthquake Engineering", "Elective-III",
                                                "Project-I",
                                                "Seminar"),
                                8,
                                Arrays.asList("Major Project", "Internship", "Professional Ethics", "Elective-IV",
                                                "Technical Report"));
        }

        // Helper to register curriculum slightly cleaner
        private static void registerCurriculum(String code, String name, Object... semesterData) {
                Map<Integer, List<String>> branchSubjects = new HashMap<>();
                for (int i = 0; i < semesterData.length; i += 2) {
                        Integer sem = (Integer) semesterData[i];
                        @SuppressWarnings("unchecked")
                        List<String> subjs = (List<String>) semesterData[i + 1];
                        branchSubjects.put(sem, subjs);
                }
                CURRICULUM.put(code, branchSubjects);
        }

        @Override
        public void run(String... args) throws Exception {
                System.out.println("=================================================");
                System.out.println("       SUBJECT SEEDER & DIAGNOSTICS              ");
                System.out.println("=================================================");

                List<Department> departments = departmentRepository.findAll();

                for (Department dept : departments) {
                        // Attempt to match Dept Code or Name to our Curriculum Keys
                        String matchKey = null;
                        if (CURRICULUM.containsKey(dept.getCode()))
                                matchKey = dept.getCode();
                        else if (CURRICULUM.containsKey(dept.getName()))
                                matchKey = dept.getName();
                        else {
                                // Try fuzzy match
                                for (String key : CURRICULUM.keySet()) {
                                        if (dept.getName().toUpperCase().contains(key)
                                                        || dept.getCode().toUpperCase().contains(key)) {
                                                matchKey = key;
                                                break;
                                        }
                                }
                        }

                        if (matchKey == null) {
                                System.out.println("SKIPPING: No curriculum found for " + dept.getName() + " ("
                                                + dept.getCode() + ")");
                                continue;
                        }

                        System.out.println("PROCESSING: " + dept.getName() + " (Matched: " + matchKey + ")");
                        Map<Integer, List<String>> semesterPlan = CURRICULUM.get(matchKey);

                        for (Map.Entry<Integer, List<String>> entry : semesterPlan.entrySet()) {
                                Integer sem = entry.getKey();
                                List<String> requiredSubjects = entry.getValue();

                                long currentCount = subjectRepository.countByDepartmentIdAndSemester(dept.getId(), sem);
                                if (currentCount < requiredSubjects.size()) { // If missing, we seed specific missing
                                                                              // ones, or just all
                                                                              // if empty
                                        System.out.println("   - Sem " + sem + ": Found " + currentCount + ", Seeding "
                                                        + requiredSubjects.size() + "...");

                                        for (int i = 0; i < requiredSubjects.size(); i++) {
                                                String subjName = requiredSubjects.get(i);
                                                // Check if this specific subject exists to avoid duplicates
                                                // Since we don't have existsByNameAndDeptAndSem, we'll fetch list and
                                                // check
                                                // Optimally: just check against mapped Subject Code

                                                String desiredCode = matchKey + "-" + sem + "0" + (i + 1); // e.g.,
                                                                                                           // CSE-101

                                                boolean exists = subjectRepository.existsByCode(desiredCode);
                                                if (!exists) {
                                                        Subject newSubject = new Subject();
                                                        newSubject.setName(subjName);
                                                        newSubject.setCode(desiredCode);
                                                        newSubject.setDepartment(dept);
                                                        newSubject.setSemester(sem);
                                                        newSubject.setCredits(3); // Default
                                                        newSubject.setStatus("ACTIVE");
                                                        subjectRepository.save(newSubject);
                                                }
                                        }
                                } else {
                                        System.out.println("   - Sem " + sem + ": OK (" + currentCount + " subjects)");
                                }
                        }
                }
                System.out.println("=================================================");
                System.out.println("       SEEDING COMPLETE                          ");
                System.out.println("=================================================");
        }
}
