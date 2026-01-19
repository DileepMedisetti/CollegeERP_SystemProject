import axios from '../api/axiosConfig';

// Removed explicit ID params as backend now infers from Token

const getAssignedSubjects = () => {
    return axios.get('/faculty/subjects');
};

const getStudentsForSubject = (subjectId) => {
    return axios.get(`/faculty/subjects/students/${subjectId}`);
};

const getTimetable = () => {
    return axios.get('/faculty/timetable');
};

const markAttendance = (attendanceData) => {
    return axios.post('/faculty/attendance', attendanceData);
};

const uploadMarks = (marksData) => {
    return axios.post('/faculty/marks', marksData);
};

const FacultyService = {
    getAssignedSubjects,
    getStudentsForSubject,
    getTimetable,
    markAttendance,
    uploadMarks
};

export default FacultyService;
