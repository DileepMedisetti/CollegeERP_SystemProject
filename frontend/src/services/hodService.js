import axios from '../api/axiosConfig';

const getStats = () => {
    return axios.get('/hod/stats');
};

const getPendingFaculty = () => {
    return axios.get('/hod/faculty/pending');
};

const getDepartmentFaculty = () => {
    return axios.get('/hod/faculty');
};

const approveFaculty = (facultyId) => {
    return axios.post(`/hod/faculty/approve/${facultyId}`);
};

const rejectFaculty = (facultyId) => {
    return axios.post(`/hod/faculty/reject/${facultyId}`);
};

const getSubjects = (semester) => {
    return axios.get('/hod/subjects', { params: { semester } });
};

const createSubject = (subjectData) => {
    return axios.post('/hod/subjects', subjectData);
};

const assignFacultyToSubject = (subjectId, facultyId) => {
    return axios.put(`/hod/subjects/${subjectId}/assign/${facultyId}`);
};

const createTimetable = (timetableData) => {
    return axios.post('/hod/timetable', timetableData);
};

const getStudentFees = () => {
    return axios.get('/hod/students/fees');
};

const getStudentResults = () => {
    return axios.get('/hod/students/results');
};

const initSubjects = () => {
    return axios.post('/hod/subjects/init');
};

const HodService = {
    getStats,
    getPendingFaculty,
    getDepartmentFaculty,
    approveFaculty,
    rejectFaculty,
    getSubjects,
    createSubject,
    assignFacultyToSubject,
    createTimetable,
    getStudentFees,
    getStudentResults,
    initSubjects
};

export default HodService;
