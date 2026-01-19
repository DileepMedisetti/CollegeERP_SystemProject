import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, CircularProgress, Alert, useTheme, Button, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AccountantService from '../../services/accountantService';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const AccountantDashboard = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        AccountantService.getDashboardStats()
            .then(res => setStats(res.data))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch dashboard stats.");
            })
            .finally(() => setLoading(false));
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);
    };

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* FINANCIAL HEADER */}
            <Paper
                elevation={0}
                sx={{
                    p: 4,
                    mb: 4,
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.main} 100%)`,
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                        Financial Dashboard
                    </Typography>
                    <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                        Track collections, pending fees, and record new payments.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    sx={{ bgcolor: 'white', color: theme.palette.primary.dark, fontWeight: 'bold' }}
                    startIcon={<AddCircleIcon />}
                    onClick={() => navigate('/accountant/payments')}
                >
                    Record Payment
                </Button>
            </Paper>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Grid container spacing={3}>
                {/* 1. TOTAL EXPECTED */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card sx={{ height: '100%', boxShadow: theme.shadows[2] }}>
                        <CardContent>
                            <Typography color="text.secondary" variant="subtitle2" sx={{ fontWeight: 600 }}>TOTAL EXPECTED REVENUE</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary', mt: 1 }}>{formatCurrency(stats.totalFeeExpected)}</Typography>
                            <Typography variant="caption" color="text.secondary">Based on Student Enrollment</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 2. TOTAL COLLECTED */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card sx={{ height: '100%', bgcolor: '#f0fdf4', border: '1px solid #bbf7d0', boxShadow: 'none' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="success.dark" variant="subtitle2" sx={{ fontWeight: 600 }}>TOTAL COLLECTED</Typography>
                                <AttachMoneyIcon color="success" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'success.dark', mt: 1 }}>{formatCurrency(stats.totalFeeCollected)}</Typography>
                            <Typography variant="caption" sx={{ color: 'success.dark' }}>Received Fees</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* 3. TOTAL PENDING */}
                <Grid item xs={12} sm={6} md={4}>
                    <Card sx={{ height: '100%', bgcolor: '#fef2f2', border: '1px solid #fecaca', boxShadow: 'none' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="error.dark" variant="subtitle2" sx={{ fontWeight: 600 }}>TOTAL PENDING</Typography>
                                <ReceiptLongIcon color="error" />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 800, color: 'error.dark', mt: 1 }}>{formatCurrency(stats.totalFeePending)}</Typography>
                            <Typography variant="caption" sx={{ color: 'error.dark' }}>Outstanding Dues</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AccountantDashboard;
