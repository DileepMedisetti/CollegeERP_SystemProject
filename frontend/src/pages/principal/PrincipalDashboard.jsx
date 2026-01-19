import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, CircularProgress, Alert, useTheme, Paper, Divider } from '@mui/material';
import PrincipalService from '../../services/principalService';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import PaymentIcon from '@mui/icons-material/Payment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

const PrincipalDashboard = () => {
    const theme = useTheme();
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        PrincipalService.getInstitutionStats()
            .then(res => setStats(res.data))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch institution statistics.");
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <CircularProgress />;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);
    };

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* EXECUTIVE HEADER */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    mb: 4,
                    borderRadius: 2,
                    bgcolor: 'white',
                    borderLeft: `6px solid ${theme.palette.primary.main}`,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
            >
                <Grid container alignItems="center">
                    <Grid item xs={12}>
                        <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: 1.5 }}>
                            INSTITUTION OVERVIEW
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: -1 }}>
                            Principal Dashboard
                        </Typography>
                        <Typography variant="subtitle1" sx={{ color: 'text.secondary', mt: 1 }}>
                            Executive summary of academic and financial performance.
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: 1 }}>
                Key Performance Indicators
            </Typography>

            <Grid container spacing={3}>
                {/* 1. ACADEMIC GROWTH (Students + Faculty) */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[2] }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                <SchoolIcon color="primary" sx={{ fontSize: 32, mr: 2 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Institution Staffing & Enrollment</Typography>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                                        <Typography variant="subtitle2" color="text.secondary">TOTAL STUDENTS</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.totalStudents}</Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={6}>
                                    <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                                        <Typography variant="subtitle2" color="text.secondary">TOTAL FACULTY</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>{stats.totalFaculty}</Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 2. ACADEMIC PERFORMANCE (Pass/Fail) */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[2] }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                <TrendingUpIcon color="secondary" sx={{ fontSize: 32, mr: 2 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Academic Performance</Typography>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <Box sx={{ p: 2, bgcolor: 'success.light', color: 'white', borderRadius: 2 }}>
                                        <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>OVERALL PASS</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.overallPassPercentage}%</Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={6}>
                                    <Box sx={{ p: 2, bgcolor: 'error.light', color: 'white', borderRadius: 2 }}>
                                        <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>OVERALL FAIL</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.overallFailPercentage}%</Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 3. FINANCIAL HEALTH */}
                <Grid item xs={12}>
                    <Card sx={{ bgcolor: 'secondary.main', color: 'white' }}>
                        <CardContent sx={{ p: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between' }}>
                            <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <AccountBalanceIcon sx={{ mr: 2 }} />
                                    <Typography variant="h5" sx={{ fontWeight: 700 }}>Financial Overview</Typography>
                                </Box>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>Current academic year fee collection status</Typography>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 6, mt: { xs: 3, md: 0 } }}>
                                <Box>
                                    <Typography variant="caption" sx={{ opacity: 0.8, letterSpacing: 1 }}>COLLECTED</Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 800 }}>{formatCurrency(stats.totalCollected)}</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="caption" sx={{ opacity: 0.8, letterSpacing: 1 }}>PENDING</Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#fbbf24' }}>{formatCurrency(stats.totalPending)}</Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default PrincipalDashboard;
