import React, { useEffect, useState, useContext } from 'react';
import { Grid, Typography, Box, Card, CardContent, Button, LinearProgress, useTheme, Paper, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import StudentService from '../../services/studentService';
import { AuthContext } from '../../auth/AuthContext';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PaymentIcon from '@mui/icons-material/Payment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const theme = useTheme();
    const [profile, setProfile] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [marks, setMarks] = useState([]);
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (user && user.id) {
                try {
                    const [profRes, attRes, marksRes, feesRes] = await Promise.all([
                        StudentService.getProfile(user.id),
                        StudentService.getMyAttendance(user.id),
                        StudentService.getMyMarks(user.id),
                        StudentService.getMyFees(user.id)
                    ]);
                    setProfile(profRes.data);
                    setAttendance(Array.isArray(attRes.data) ? attRes.data : []);
                    setMarks(Array.isArray(marksRes.data) ? marksRes.data : []);
                    setFees(Array.isArray(feesRes.data) ? feesRes.data : []);
                } catch (error) {
                    console.error("Failed to fetch student data", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchData();
    }, [user]);

    // KPI Calculations
    const safeAttendance = Array.isArray(attendance) ? attendance : [];
    const totalClasses = safeAttendance.length;
    const presentClasses = safeAttendance.filter(a => a.status === 'P').length;
    const attendancePercentage = totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(1) : 0;

    const safeFees = Array.isArray(fees) ? fees : [];
    const currentFee = safeFees.length > 0 ? safeFees[0] : { totalFee: 0, paidFee: 0, dueFee: 0, status: 'N/A' };
    const feeStatus = currentFee.dueFee > 0 ? 'PENDING' : 'PAID';

    if (loading) return <LinearProgress sx={{ height: 4 }} />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* WELCOME BANNER */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    mb: 4,
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: 'white',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: { md: 'center' },
                    justifyContent: 'space-between',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: -0.5 }}>
                        Welcome back, {profile?.name || user?.username?.split('@')[0]}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ opacity: 0.9, fontWeight: 500 }}>
                        {profile?.department?.name} • Semester {profile?.semester || 1}
                    </Typography>
                </Box>
                <Box sx={{ mt: { xs: 2, md: 0 }, display: 'flex', gap: 2 }}>
                    <Button
                        variant="contained"
                        sx={{ bgcolor: 'white', color: theme.palette.primary.main, '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
                        onClick={() => navigate('/student/timetable')}
                        startIcon={<CalendarMonthIcon />}
                    >
                        View Timetable
                    </Button>
                </Box>
            </Paper>

            {/* KPI STATS */}
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: 1 }}>
                Academic Overview
            </Typography>

            <Grid container spacing={3}>
                {/* 1. ATTENDANCE */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }} onClick={() => navigate('/student/attendance')}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Avatar sx={{ bgcolor: 'primary.light', color: 'white' }}><CheckCircleIcon /></Avatar>
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', bgcolor: 'background.default', px: 1, py: 0.5, borderRadius: 1 }}>
                                    ATTENDANCE
                                </Typography>
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.5 }}>
                                {attendancePercentage}%
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                                Total Classes: <span style={{ fontWeight: 600, marginLeft: 4 }}>{totalClasses}</span>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 2. FEE STATUS */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }} onClick={() => navigate('/student/fees')}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Avatar sx={{ bgcolor: feeStatus === 'PAID' ? 'success.light' : 'error.light', color: 'white' }}><PaymentIcon /></Avatar>
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', bgcolor: 'background.default', px: 1, py: 0.5, borderRadius: 1 }}>
                                    FEES
                                </Typography>
                            </Box>
                            <Typography variant="h4" sx={{ fontWeight: 800, color: feeStatus === 'PAID' ? 'success.main' : 'error.main', mb: 0.5 }}>
                                {feeStatus}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Due Amount: <span style={{ fontWeight: 600 }}>₹{currentFee.dueFee}</span>
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 3. RESULTS */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }} onClick={() => navigate('/student/results')}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Avatar sx={{ bgcolor: 'secondary.light', color: 'white' }}><TrendingUpIcon /></Avatar>
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', bgcolor: 'background.default', px: 1, py: 0.5, borderRadius: 1 }}>
                                    RESULTS
                                </Typography>
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                                View Report
                            </Typography>
                            <Button size="small" endIcon={<ArrowForwardIcon />} sx={{ p: 0 }}>Check Marks</Button>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 4. PROFILE */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', bgcolor: 'primary.main', color: 'white' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <SchoolIcon sx={{ opacity: 0.8 }} />
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', bgcolor: 'white', px: 1, py: 0.5, borderRadius: 1 }}>
                                    ACADEMIC
                                </Typography>
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                                {profile?.department?.code || 'DEPT'}
                            </Typography>
                            <Typography variant="caption" sx={{ opacity: 0.8 }}>
                                Roll: {profile?.rollNumber || 'N/A'}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default StudentDashboard;
