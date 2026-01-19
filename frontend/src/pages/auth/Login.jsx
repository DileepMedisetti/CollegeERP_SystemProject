import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../auth/AuthContext';
import {
    Button, TextField, Box, Typography, Alert,
    InputAdornment, IconButton, CircularProgress, Container, Paper
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import '../../styles/auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Basic Validation
        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        setLoading(true);
        try {
            const user = await login(email, password);
            console.log("Login successful. User roles:", user.roles);

            // Normalize roles to facilitate checks (handle both "ADMIN" and "ROLE_ADMIN")
            const roles = user.roles.map(r => r.startsWith('ROLE_') ? r : 'ROLE_' + r);

            // Strict Role-based Post-Login Redirection
            if (roles.includes('ROLE_ADMIN')) navigate('/admin/dashboard');
            else if (roles.includes('ROLE_PRINCIPAL')) navigate('/principal/dashboard');
            else if (roles.includes('ROLE_HOD')) navigate('/hod/dashboard');
            else if (roles.includes('ROLE_FACULTY')) navigate('/faculty/dashboard');
            else if (roles.includes('ROLE_STUDENT')) navigate('/student/dashboard');
            else if (roles.includes('ROLE_ACCOUNTANT')) navigate('/accountant/dashboard');
            else navigate('/');
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.message || 'Invalid email or password. Please try again.';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container component="main" maxWidth="sm" className="auth-container">
            <Paper elevation={3} className="auth-paper">
                <Typography variant="h5" align="center" className="auth-title">
                    Welcome Back
                </Typography>
                <Typography variant="body1" align="center" className="auth-subtitle">
                    Secure Role-Based Access
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        label="Email Address"
                        name="email"
                        autoComplete="email"
                        autoFocus
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-field"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EmailOutlinedIcon color="action" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        id="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-field"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockOutlinedIcon color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        className="auth-btn"
                        sx={{ mt: 3 }}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                    </Button>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?{' '}
                            <Link to="/register" style={{ color: '#4f46e5', textDecoration: 'none', fontWeight: 600 }}>
                                Register
                            </Link>
                        </Typography>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;
