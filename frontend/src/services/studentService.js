import axios from '../api/axiosConfig';

const getProfile = (userId) => {
    return axios.get(`/student/profile/${userId}`);
};

const getMyAttendance = (userId) => {
    return axios.get(`/student/attendance/${userId}`);
};

const getMyMarks = (userId) => {
    return axios.get(`/student/marks/${userId}`);
};

const getMyFees = (userId) => {
    return axios.get(`/student/fees/${userId}`);
};

const getTimetable = (userId) => {
    return axios.get(`/student/timetable/${userId}`);
};

const payFee = (paymentData) => {
    return axios.post(`/student/pay-fee`, paymentData);
};

const getPaymentHistory = (userId) => {
    return axios.get(`/student/payments/${userId}`);
};

const StudentService = {
    getProfile,
    getMyAttendance,
    getMyMarks,
    getMyFees,
    getTimetable,
    payFee,
    getPaymentHistory
};

export default StudentService;
