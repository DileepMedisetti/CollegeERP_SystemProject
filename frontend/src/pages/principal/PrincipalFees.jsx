import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip } from '@mui/material';
import PrincipalService from '../../services/principalService';

const PrincipalFees = () => {
    const [feeStats, setFeeStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        PrincipalService.getFeeStats()
            .then(res => setFeeStats(res.data))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch fee stats.");
            })
            .finally(() => setLoading(false));
    }, []);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Fee Collection Overview
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Expected Fee</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'green' }}>Collected Fee</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'red' }}>Pending Fee</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {feeStats.map((dept) => (
                            <TableRow key={dept.departmentName} hover>
                                <TableCell>{dept.departmentName}</TableCell>
                                <TableCell>{formatCurrency(dept.totalFeeExpected)}</TableCell>
                                <TableCell>{formatCurrency(dept.totalFeeCollected)}</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: '#b91c1c' }}>{formatCurrency(dept.totalPendingAmount)}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={dept.status}
                                        color={dept.status === 'Good' ? 'success' : 'warning'}
                                        size="small"
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default PrincipalFees;
