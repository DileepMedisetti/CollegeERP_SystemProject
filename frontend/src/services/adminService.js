import axios from '../api/axiosConfig';

const getAllUsers = () => {
    return axios.get('/admin/users');
};

const createUser = (user) => {
    return axios.post('/admin/users', user);
};

const deleteUser = (userId) => {
    return axios.delete(`/admin/users/${userId}`);
};

const getAllDepartments = () => {
    return axios.get('/admin/departments');
};

const createDepartment = (department) => {
    return axios.post('/admin/departments', department);
};

const updateUserStatus = (userId, enabled) => {
    return axios.put(`/admin/users/${userId}/status`, { enabled });
};

const getSystemStats = () => {
    return axios.get('/admin/stats');
};

const getSubjects = (deptId, semester) => {
    return axios.get(`/admin/departments/${deptId}/subjects`, { params: { semester } });
};

const addSubject = (deptId, subject) => {
    return axios.post(`/admin/departments/${deptId}/subjects`, subject);
};

const deleteSubject = (subjectId) => {
    return axios.delete(`/admin/subjects/${subjectId}`);
};

const AdminService = {
    getAllUsers,
    createUser,
    deleteUser,
    getAllDepartments,
    createDepartment,
    updateUserStatus,
    getSystemStats,
    getSubjects,
    addSubject,
    deleteSubject
};

export default AdminService;
