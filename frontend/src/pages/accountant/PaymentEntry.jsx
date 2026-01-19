import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, TextField, Button, Grid, MenuItem, Alert, CircularProgress } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import AccountantService from '../../services/accountantService'; // Ensure this service exists

const PaymentEntry = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const studentData = location.state?.student || null;

    const [formData, setFormData] = useState({
        studentId: '',
        rollNumber: '',
        name: '',
        amount: '',
        mode: 'Cash',
        referenceNo: '',
        remarks: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (studentData) {
            setFormData(prev => ({
                ...prev,
                studentId: studentData.id,
                rollNumber: studentData.rollNumber,
                name: studentData.name,
                // Prefill amount with due amount if available, optional
                amount: studentData.dueAmount || ''
            }));
        }
    }, [studentData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        // Basic Validation
        if (!formData.studentId) {
            setError("Please select a student from the Student Fees page first."); // Or implement search here
            setLoading(false);
            return;
        }

        const payload = {
            studentId: formData.studentId,
            amount: formData.amount,
            mode: formData.mode,
            referenceNo: formData.referenceNo
        };

        AccountantService.recordPayment(payload)
            .then(() => {
                setSuccess("Payment recorded successfully!");
                setTimeout(() => navigate('/accountant/fees'), 2000);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to record payment.");
            })
            .finally(() => setLoading(false));
    };

    return (
        <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Record Payment
            </Typography>

            {!studentData && <Alert severity="warning" sx={{ mb: 3 }}>No student selected. Please go to "Student Fees" and click "Pay".</Alert>}

            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper elevation={2} sx={{ p: 3 }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Student Name"
                                value={formData.name}
                                disabled
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Roll Number"
                                value={formData.rollNumber}
                                disabled
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Amount"
                                name="amount"
                                type="number"
                                required
                                value={formData.amount}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                select
                                fullWidth
                                label="Payment Mode"
                                name="mode"
                                value={formData.mode}
                                onChange={handleChange}
                            >
                                <MenuItem value="Cash">Cash</MenuItem>
                                <MenuItem value="UPI">UPI</MenuItem>
                                <MenuItem value="Card">Card</MenuItem>
                                <MenuItem value="Net Banking">Net Banking</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Reference Number"
                                name="referenceNo"
                                value={formData.referenceNo}
                                onChange={handleChange}
                                placeholder="Transaction ID / Receipt No"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={loading || !formData.studentId}
                            >
                                {loading ? <CircularProgress size={24} /> : "Submit Payment"}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
};

export default PaymentEntry;
