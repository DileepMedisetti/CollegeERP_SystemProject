import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../../services/authService';
import {
    Button, TextField, Box, Typography,
    Alert, CircularProgress, MenuItem,
    Grid, Paper, Container
} from '@mui/material';
import '../../styles/auth.css'; // Import custom styles

const Register = () => {
    const navigate = useNavigate();
    const [registrationType, setRegistrationType] = useState(null); // 'student' or 'faculty'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [departments] = useState(['CSE', 'AIML', 'CAD', 'CSM', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL']);

    // Form fields
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        contactNumber: '',
        registrationNumber: '',
        department: '',
        password: '',
        startYear: '',
        endYear: '',
        semester: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const role = registrationType === 'student' ? 'STUDENT' : 'FACULTY';

            // Map form data to backend expected format
            const payload = {
                username: formData.email,
                email: formData.email,
                password: formData.password,
                role: [role],
                fullName: formData.fullName,
                registrationNumber: formData.registrationNumber,
                contactNumber: formData.contactNumber,
                department: formData.department,
                startYear: registrationType === 'student' ? parseInt(formData.startYear) : null,
                endYear: registrationType === 'student' ? parseInt(formData.endYear) : null,
                semester: registrationType === 'student' ? parseInt(formData.semester) : null,
            };

            await AuthService.register(payload);
            navigate('/login');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const renderRegistrationSelection = () => (
        <Box sx={{ textAlign: 'center', py: 5 }}>
            <Typography variant="h4" className="auth-title">
                Join Us
            </Typography>
            <Typography variant="subtitle1" className="auth-subtitle">
                Select your role to proceed with registration
            </Typography>
            <Grid container spacing={3} justifyContent="center">
                <Grid item>
                    <Button
                        variant="contained"
                        className="role-btn-student"
                        onClick={() => setRegistrationType('student')}
                    >
                        Student Registration
                    </Button>
                </Grid>
                <Grid item>
                    <Button
                        variant="outlined"
                        className="role-btn-faculty"
                        onClick={() => setRegistrationType('faculty')}
                    >
                        Faculty Registration
                    </Button>
                </Grid>
            </Grid>
            <Box sx={{ mt: 4 }}>
                <Typography variant="body2">
                    Already have an account? <Link to="/login" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
                </Typography>
            </Box>
        </Box>
    );

    const renderForm = () => (
        <Paper elevation={3} className="auth-paper">
            <Typography variant="h5" align="center" className="auth-title">
                {registrationType === 'student' ? 'Student Registration' : 'Faculty Registration'}
            </Typography>
            <Typography variant="body2" align="center" className="auth-subtitle">
                Please fill in the details below
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Box component="form" onSubmit={handleRegister}>
                <Grid container spacing={2}>

                    {/* Full Name */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth label="Full Name" name="fullName"
                            value={formData.fullName} onChange={handleChange} required
                            className="auth-field"
                        />
                    </Grid>

                    {/* Email */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth label="Email Address" name="email" type="email"
                            value={formData.email} onChange={handleChange} required
                            placeholder="student@college.com"
                            className="auth-field"
                        />
                    </Grid>

                    {/* Reg No */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth label={registrationType === 'student' ? "Register Number" : "Faculty ID"}
                            name="registrationNumber"
                            value={formData.registrationNumber} onChange={handleChange} required
                            className="auth-field"
                        />
                    </Grid>

                    {/* Department */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth select label="Department" name="department"
                            value={formData.department} onChange={handleChange} required
                            className="auth-field"
                        >
                            {departments.map((dept) => (
                                <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                            ))}
                        </TextField>
                    </Grid>

                    {/* Contact */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth label="Contact Number" name="contactNumber" type="tel"
                            value={formData.contactNumber} onChange={handleChange} required
                            placeholder="9876543210"
                            inputProps={{ pattern: "[0-9]{10}", maxLength: 10 }}
                            className="auth-field"
                        />
                    </Grid>

                    {/* Student Year/Sem Fields */}
                    {registrationType === 'student' && (
                        <>
                            {/* Start Year */}
                            <Grid item xs={12} className="auth-grid-item">
                                <TextField
                                    fullWidth select label="Start Year" name="startYear"
                                    value={formData.startYear} onChange={handleChange} required
                                    className="auth-field"
                                >
                                    {Array.from({ length: 13 }, (_, i) => 2018 + i).map(y => (
                                        <MenuItem key={y} value={y}>{y}</MenuItem>
                                    ))}
                                </TextField>
                            </Grid>

                            {/* End Year */}
                            <Grid item xs={12} className="auth-grid-item">
                                <TextField
                                    fullWidth select label="End Year" name="endYear"
                                    value={formData.endYear} onChange={handleChange} required
                                    className="auth-field"
                                >
                                    {Array.from({ length: 14 }, (_, i) => 2022 + i).map(y => (
                                        <MenuItem key={y} value={y}>{y}</MenuItem>
                                    ))}
                                </TextField>
                            </Grid>

                            {/* Semester */}
                            <Grid item xs={12} className="auth-grid-item">
                                <TextField
                                    fullWidth select label="Semester" name="semester"
                                    value={formData.semester} onChange={handleChange} required
                                    className="auth-field"
                                >
                                    {Array.from({ length: 8 }, (_, i) => i + 1).map(s => (
                                        <MenuItem key={s} value={s}>{s}</MenuItem>
                                    ))}
                                </TextField>
                            </Grid>
                        </>
                    )}

                    {/* Password */}
                    <Grid item xs={12} className="auth-grid-item">
                        <TextField
                            fullWidth label="Password" name="password" type="password"
                            value={formData.password} onChange={handleChange} required
                            inputProps={{ minLength: 6 }}
                            className="auth-field"
                        />
                    </Grid>

                    <Grid item xs={12} className="auth-grid-item">
                        <Button
                            type="submit" fullWidth variant="contained"
                            disabled={loading}
                            className="auth-btn"
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Complete Registration'}
                        </Button>
                    </Grid>
                </Grid>

                <Button
                    fullWidth sx={{ mt: 2, textTransform: 'none' }}
                    onClick={() => { setRegistrationType(null); setError(''); }}
                >
                    Back to Role Selection
                </Button>
            </Box>
        </Paper>
    );

    return (
        <Container component="main" className="auth-container">
            {!registrationType ? renderRegistrationSelection() : renderForm()}
        </Container>
    );
};

export default Register;
