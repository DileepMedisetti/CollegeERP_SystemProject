import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from '../auth/PrivateRoute';
import DashboardLayout from '../components/layout/DashboardLayout';
import AuthLayout from '../layout/AuthLayout';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import UserList from '../pages/admin/UserList';
import DepartmentList from '../pages/admin/DepartmentList';
import SubjectList from '../pages/admin/SubjectList';
import FacultyAttendance from '../pages/faculty/FacultyAttendance';
import FacultyDashboard from '../pages/faculty/FacultyDashboard';
import StudentDashboard from '../pages/student/StudentDashboard';
import PaymentEntry from '../pages/accountant/PaymentEntry';
import FeeStructure from '../pages/accountant/FeeStructure';
import PaymentReports from '../pages/accountant/PaymentReports';
import HODDashboard from '../pages/hod/HODDashboard';
import HODFacultyApprovals from '../pages/hod/HODFacultyApprovals';
import HODSubjects from '../pages/hod/HODSubjects';
import HODTimetable from '../pages/hod/HODTimetable';
import HODStudentFees from '../pages/hod/HODStudentFees';
import HODStudentResults from '../pages/hod/HODStudentResults';
import AccountantDashboard from '../pages/accountant/AccountantDashboard';
import StudentAttendance from '../pages/student/StudentAttendance';
import StudentTimetable from '../pages/student/StudentTimetable';
import StudentResults from '../pages/student/StudentResults';
import StudentFees from '../pages/student/StudentFees';
import FacultySubjects from '../pages/faculty/FacultySubjects';
import FacultyMarks from '../pages/faculty/FacultyMarks';
import FacultyTimetable from '../pages/faculty/FacultyTimetable';
import PrincipalDashboard from '../pages/principal/PrincipalDashboard';
import PrincipalAcademic from '../pages/principal/PrincipalAcademic';
import PrincipalFees from '../pages/principal/PrincipalFees';
import PrincipalStudents from '../pages/principal/PrincipalStudents';
import PrincipalTimetable from '../pages/principal/PrincipalTimetable';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes (Auth) */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>

            <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute />}>
                <Route element={<DashboardLayout />}>

                    {/* Admin */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_ADMIN']} />}>
                        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
                        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/users" element={<UserList />} />
                        <Route path="/admin/departments" element={<DepartmentList />} />
                        <Route path="/admin/subjects" element={<SubjectList />} />
                    </Route>

                    {/* Principal */}
                    {/* Principal */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_PRINCIPAL']} />}>
                        <Route path="/principal" element={<Navigate to="/principal/dashboard" replace />} />
                        <Route path="/principal/dashboard" element={<PrincipalDashboard />} />
                        <Route path="/principal/academic" element={<PrincipalAcademic />} />
                        <Route path="/principal/fees" element={<PrincipalFees />} />
                        <Route path="/principal/students" element={<PrincipalStudents />} />
                        <Route path="/principal/timetables" element={<PrincipalTimetable />} />
                    </Route>

                    {/* HOD */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_HOD']} />}>
                        <Route path="/hod/dashboard" element={<HODDashboard />} />
                        <Route path="/hod/faculty-approvals" element={<HODFacultyApprovals />} />
                        <Route path="/hod/subjects" element={<HODSubjects />} />
                        <Route path="/hod/timetable" element={<HODTimetable />} />
                        <Route path="/hod/student-fees" element={<HODStudentFees />} />
                        <Route path="/hod/student-results" element={<HODStudentResults />} />
                    </Route>

                    {/* Faculty */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_FACULTY']} />}>
                        <Route path="/faculty" element={<Navigate to="/faculty/dashboard" replace />} />
                        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
                        <Route path="/faculty/attendance" element={<FacultyAttendance />} />
                        <Route path="/faculty/subjects" element={<FacultySubjects />} />
                        <Route path="/faculty/marks" element={<FacultyMarks />} />
                        <Route path="/faculty/timetable" element={<FacultyTimetable />} />
                    </Route>

                    {/* Student */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_STUDENT']} />}>
                        <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
                        <Route path="/student/dashboard" element={<StudentDashboard />} />
                        <Route path="/student/attendance" element={<StudentAttendance />} />
                        <Route path="/student/timetable" element={<StudentTimetable />} />
                        <Route path="/student/results" element={<StudentResults />} />
                        <Route path="/student/fees" element={<StudentFees />} />
                    </Route>

                    {/* Accountant */}
                    <Route element={<PrivateRoute allowedRoles={['ROLE_ACCOUNTANT']} />}>
                        <Route path="/accountant" element={<Navigate to="/accountant/dashboard" replace />} />
                        <Route path="/accountant/dashboard" element={<AccountantDashboard />} />
                        <Route path="/accountant/fees" element={<FeeStructure />} />
                        <Route path="/accountant/payments" element={<PaymentEntry />} />
                        <Route path="/accountant/reports" element={<PaymentReports />} />
                    </Route>
                </Route>
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRoutes;
