import React, { useEffect, useState, useContext } from 'react';
import { Box, Grid, Card, CardContent, Typography, CircularProgress, Alert, useTheme, Button, Avatar, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../auth/AuthContext';
import FacultyService from '../../services/facultyService';
import ClassIcon from '@mui/icons-material/Class';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EventNoteIcon from '@mui/icons-material/EventNote';

const FacultyDashboard = () => {
    const { user } = useContext(AuthContext);
    const theme = useTheme();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ assignedSubjects: 0, totalStudents: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user && user.id) {
            FacultyService.getAssignedSubjects()
                .then(res => {
                    const subjects = res.data;
                    const subjectCount = subjects.length;
                    setStats({ assignedSubjects: subjectCount, totalStudents: 'N/A' });
                })
                .catch(err => {
                    console.error("Failed to fetch faculty stats", err);
                    setError("Failed to load dashboard data.");
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* WELCOME SECTION */}
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: -0.5 }}>
                        Faculty Dashboard
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Manage your classes, attendance, and student results.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<EventNoteIcon />}
                    onClick={() => navigate('/faculty/timetable')}
                    sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
                >
                    My Schedule
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Grid container spacing={3}>
                {/* 1. SUBJECTS KPI */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card
                        sx={{
                            height: '100%',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'visible',
                            boxShadow: theme.shadows[2],
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.shadows[8] }
                        }}
                        onClick={() => navigate('/faculty/subjects')}
                    >
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                                <Avatar sx={{ bgcolor: 'primary.light', width: 56, height: 56 }}>
                                    <ClassIcon fontSize="large" sx={{ color: 'white' }} />
                                </Avatar>
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
                                {stats.assignedSubjects}
                            </Typography>
                            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Assigned Subjects
                            </Typography>
                            <Button
                                endIcon={<ArrowForwardIcon />}
                                sx={{ mt: 2, p: 0, '&:hover': { bgcolor: 'transparent' } }}
                            >
                                View Details
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 2. ATTENDANCE ACTION */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card
                        sx={{
                            height: '100%',
                            cursor: 'pointer',
                            background: `linear-gradient(135deg, ${theme.palette.success.light} 0%, ${theme.palette.success.main} 100%)`,
                            color: 'white',
                            boxShadow: theme.shadows[3],
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.shadows[8] }
                        }}
                        onClick={() => navigate('/faculty/attendance')}
                    >
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                                    <CheckCircleIcon fontSize="large" />
                                </Avatar>
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                                Mark Attendance
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Record daily attendance for your assigned classes.
                            </Typography>
                            <Button
                                variant="contained"
                                sx={{ bgcolor: 'white', color: 'success.dark', fontWeight: 'bold' }}
                            >
                                Start Now
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 3. RESULTS ACTION */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card
                        sx={{
                            height: '100%',
                            cursor: 'pointer',
                            background: `linear-gradient(135deg, ${theme.palette.warning.light} 0%, ${theme.palette.warning.main} 100%)`,
                            color: 'white',
                            boxShadow: theme.shadows[3],
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: theme.shadows[8] }
                        }}
                        onClick={() => navigate('/faculty/marks')}
                    >
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                                    <SchoolIcon fontSize="large" />
                                </Avatar>
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                                Enter Marks
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                                Update student results for internal and external exams.
                            </Typography>
                            <Button
                                variant="contained"
                                sx={{ bgcolor: 'white', color: 'warning.dark', fontWeight: 'bold' }}
                            >
                                Update Results
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default FacultyDashboard;
