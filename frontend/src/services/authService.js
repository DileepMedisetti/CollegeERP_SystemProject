import axios from '../api/axiosConfig';

const login = (email, password) => {
    return axios
        .post('/auth/login', {
            email,
            password,
        })
        .then((response) => {
            if (response.data.accessToken) {
                localStorage.setItem('user', JSON.stringify(response.data));
                localStorage.setItem('token', response.data.accessToken);
            }
            return response.data;
        });
};

const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};

const register = (userData) => {
    return axios.post('/auth/register', userData);
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

const AuthService = {
    login,
    register,
    logout,
    getCurrentUser,
};

export default AuthService;
