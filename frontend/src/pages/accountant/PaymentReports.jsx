import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip } from '@mui/material';
import AccountantService from '../../services/accountantService';

const PaymentReports = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        AccountantService.getPaymentHistory()
            .then(res => setHistory(res.data))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch payment history.");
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
                Payment History
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Student</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Roll No</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Mode</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Reference</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {history.map((record) => (
                            <TableRow key={record.id} hover>
                                <TableCell>{record.paymentDate}</TableCell>
                                <TableCell>{record.studentName}</TableCell>
                                <TableCell>{record.rollNumber}</TableCell>
                                <TableCell sx={{ color: 'green', fontWeight: 'bold' }}>{formatCurrency(record.amount)}</TableCell>
                                <TableCell>
                                    <Chip label={record.mode} size="small" variant="outlined" />
                                </TableCell>
                                <TableCell>{record.referenceNo || '-'}</TableCell>
                            </TableRow>
                        ))}
                        {history.length === 0 && (
                            <TableRow><TableCell colSpan={6} align="center">No payment history found.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default PaymentReports;
