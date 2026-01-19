import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, CircularProgress, Alert, useTheme, Button, Avatar, Paper, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HodService from '../../services/hodService';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FactCheckIcon from '@mui/icons-material/FactCheck';

const HODDashboard = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ totalStudents: 0, totalFaculty: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        HodService.getStats()
            .then(res => setStats(res.data))
            .catch(err => {
                console.error("Failed to fetch stats", err);
                setError("Failed to load dashboard statistics.");
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* GOVERNANCE HEADER */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    mb: 4,
                    borderRadius: 2,
                    bgcolor: 'primary.main',
                    color: 'white',
                    backgroundImage: 'linear-gradient(to right, #0f172a, #1e293b)'
                }}
            >
                <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={12} md={8}>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: -0.5 }}>
                            Department Governance
                        </Typography>
                        <Typography variant="subtitle1" sx={{ opacity: 0.8 }}>
                            Oversee faculty operations, subject assignments, and student performance.
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={4} sx={{ textAlign: { md: 'right' } }}>
                        <Button
                            variant="outlined"
                            color="inherit"
                            size="large"
                            startIcon={<FactCheckIcon />}
                            onClick={() => navigate('/hod/faculty-approvals')}
                            sx={{ borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.05)' } }}
                        >
                            Verify Approvals
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: 1 }}>
                Department Statistics
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[2], borderTop: `4px solid ${theme.palette.primary.main}` }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 600 }}>TOTAL STUDENTS</Typography>
                                <SchoolIcon color="primary" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.totalStudents}</Typography>
                            <Typography variant="caption" color="text.secondary">Enrolled in Department</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[2], borderTop: `4px solid ${theme.palette.secondary.main}` }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 600 }}>TOTAL FACULTY</Typography>
                                <PeopleIcon color="secondary" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.totalFaculty}</Typography>
                            <Typography variant="caption" color="text.secondary">Active Staff Members</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Approvals KPI - Highlighted */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', cursor: 'pointer', bgcolor: 'warning.light', color: 'white' }} onClick={() => navigate('/hod/faculty-approvals')}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, opacity: 0.9 }}>PENDING APPROVALS</Typography>
                                <FactCheckIcon sx={{ color: 'white' }} />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800 }}>Check</Typography>
                            <Typography variant="caption" sx={{ opacity: 0.9 }}>Review pending requests</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Timetable Quick Link */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' } }} onClick={() => navigate('/hod/timetable')}>
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
                            <Avatar sx={{ bgcolor: 'secondary.light', mb: 2 }}>
                                <ArrowForwardIcon />
                            </Avatar>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Manage Timetable</Typography>
                            <Typography variant="caption" color="text.secondary">Create & Edit Schedules</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default HODDashboard;
