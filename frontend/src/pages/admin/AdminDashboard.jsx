import React, { useEffect, useState } from 'react';
import { Grid, Typography, Card, CardContent, Divider, Box, Paper, CircularProgress, useTheme, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AdminService from '../../services/adminService';
import PeopleIcon from '@mui/icons-material/People';
import ClassIcon from '@mui/icons-material/Class';
import SchoolIcon from '@mui/icons-material/School';
import SettingsIcon from '@mui/icons-material/Settings';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';

const AdminDashboard = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ userCount: 0, deptCount: 0, subjectCount: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const [users, depts] = await Promise.all([
                AdminService.getAllUsers(),
                AdminService.getAllDepartments()
            ]);
            // Mocking subject count for now as there is no direct endpoint in this view
            setStats({
                userCount: users.data.length,
                deptCount: depts.data.length,
                subjectCount: 12 // Placeholder
            });
        } catch (error) {
            console.error("Failed to load stats", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* SYSTEM HEADER */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    mb: 4,
                    borderRadius: 2,
                    bgcolor: 'text.primary',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <SettingsIcon fontSize="large" sx={{ opacity: 0.8 }} />
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>
                            System Administration
                        </Typography>
                    </Box>
                    <Typography variant="subtitle1" sx={{ opacity: 0.7, ml: 6 }}>
                        Manage users, departments, and system configurations.
                    </Typography>
                </Box>
                <Button variant="outlined" color="inherit" onClick={() => navigate('/admin/users')}>
                    Manage Users
                </Button>
            </Paper>

            <Grid container spacing={3}>
                {/* 1. USERS */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[3] }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 700 }}>TOTAL USERS</Typography>
                                <SupervisorAccountIcon color="primary" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.userCount}</Typography>
                            <Typography variant="caption" color="text.secondary">Active Accounts</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 2. DEPARTMENTS */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[3] }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 700 }}>DEPARTMENTS</Typography>
                                <ClassIcon color="success" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.deptCount}</Typography>
                            <Typography variant="caption" color="text.secondary">Academic Units</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 3. SUBJECTS */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[3] }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 700 }}>SUBJECTS</Typography>
                                <SchoolIcon color="warning" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.subjectCount}</Typography>
                            <Typography variant="caption" color="text.secondary">Course Offerings</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AdminDashboard;
