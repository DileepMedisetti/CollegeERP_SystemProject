import axios from '../api/axiosConfig';

const getInstitutionStats = () => {
    return axios.get('/principal/stats');
};

const getAcademicStats = () => {
    return axios.get('/principal/academics');
};

const getFeeStats = () => {
    return axios.get('/principal/fees');
};

const getAllStudents = () => {
    return axios.get('/principal/students');
};

const getTimetables = (deptId, semester) => {
    let url = '/principal/timetables';
    const params = [];
    if (deptId) params.push(`departmentId=${deptId}`);
    if (semester) params.push(`semester=${semester}`);
    if (params.length > 0) url += `?${params.join('&')}`;
    return axios.get(url);
};

const PrincipalService = {
    getInstitutionStats,
    getAcademicStats,
    getFeeStats,
    getAllStudents,
    getTimetables
};

export default PrincipalService;
