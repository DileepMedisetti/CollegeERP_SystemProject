import axios from '../api/axiosConfig';

const getDashboardStats = () => {
    return axios.get('/accountant/stats');
};

const getAllStudentFees = () => {
    return axios.get('/accountant/fees');
};

const recordPayment = (paymentData) => {
    return axios.post('/accountant/payments', paymentData);
};

const getPaymentHistory = () => {
    return axios.get('/accountant/payments/history');
};

const AccountantService = {
    getDashboardStats,
    getAllStudentFees,
    recordPayment,
    getPaymentHistory
};

export default AccountantService;
