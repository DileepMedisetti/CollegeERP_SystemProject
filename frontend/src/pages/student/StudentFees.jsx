import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Grid, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip, Divider, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, useTheme, Card, CardContent } from '@mui/material';
import StudentService from '../../services/studentService';
import { AuthContext } from '../../auth/AuthContext';
import PaymentIcon from '@mui/icons-material/Payment';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';

const StudentFees = () => {
    const theme = useTheme();
    const { user } = useContext(AuthContext);
    const [fees, setFees] = useState(null);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [payModalOpen, setPayModalOpen] = useState(false);
    const [payAmount, setPayAmount] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });

    const fetchData = async () => {
        if (user?.id) {
            try {
                const [feeRes, payRes] = await Promise.all([
                    StudentService.getMyFees(user.id),
                    StudentService.getPaymentHistory(user.id)
                ]);
                setFees(feeRes.data && feeRes.data.length > 0 ? feeRes.data[0] : null);
                setPayments(payRes.data);
            } catch (err) {
                console.error(err);
                setMessage({ type: 'error', text: 'Failed to load fee details.' });
            } finally {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, [user]);

    const handlePayment = async () => {
        if (!payAmount || isNaN(payAmount) || Number(payAmount) <= 0) {
            alert("Please enter a valid amount.");
            return;
        }

        try {
            await StudentService.payFee({ userId: user.id, amount: Number(payAmount) });
            setMessage({ type: 'success', text: 'Payment Successful!' });
            setPayModalOpen(false);
            setPayAmount('');
            fetchData(); // Refresh data
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Payment Failed.' });
        }
    };

    if (loading) return <LinearProgress />;

    const currentFee = fees || { totalFee: 0, paidFee: 0, dueFee: 0, status: 'N/A' };

    // Card Component
    const StatCard = ({ title, value, icon, color, gradient }) => (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: gradient,
                color: '#fff',
                borderRadius: 4,
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Box sx={{ position: 'relative', zIndex: 2 }}>
                <Typography variant="subtitle2" sx={{ opacity: 0.9, fontWeight: 600, mb: 0.5 }}>{title}</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>₹{value.toLocaleString()}</Typography>
            </Box>
            <Box sx={{
                p: 1.5,
                bgcolor: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                display: 'flex',
                zIndex: 2
            }}>
                {icon}
            </Box>
            {/* Decorative Circle */}
            <Box sx={{
                position: 'absolute',
                right: -20,
                bottom: -20,
                width: 100,
                height: 100,
                bgcolor: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                zIndex: 1
            }} />
        </Paper>
    );

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto', p: { xs: 2, md: 4 } }}>
            {/* Header */}
            <Box sx={{ mb: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
                        Financial Center
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Track your academic fees and payment history.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    size="large"
                    startIcon={<PaymentIcon />}
                    onClick={() => setPayModalOpen(true)}
                    disabled={currentFee.dueFee <= 0}
                    sx={{
                        borderRadius: 3,
                        px: 4,
                        py: 1.5,
                        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                >
                    Pay Fees
                </Button>
            </Box>

            {message.text && (
                <Alert severity={message.type} sx={{ mb: 4, borderRadius: 2 }} onClose={() => setMessage({ type: '', text: '' })}>
                    {message.text}
                </Alert>
            )}

            {/* Stats Grid */}
            <Grid container spacing={3} sx={{ mb: 6 }}>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="TOTAL FEES"
                        value={currentFee.totalFee}
                        icon={<AccountBalanceWalletIcon sx={{ fontSize: 32 }} />}
                        gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="PAID AMOUNT"
                        value={currentFee.paidFee}
                        icon={<CheckCircleIcon sx={{ fontSize: 32 }} />}
                        gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <StatCard
                        title="PENDING DUES"
                        value={currentFee.dueFee}
                        icon={<WarningIcon sx={{ fontSize: 32 }} />}
                        gradient="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                    />
                </Grid>
            </Grid>

            {/* Recent Transactions */}
            <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
                <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'grey.50' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ReceiptLongIcon color="action" /> Transaction History
                    </Typography>
                </Box>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: 'background.paper' }}>
                                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', py: 2 }}>DATE</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', py: 2 }}>TRANSACTION ID</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', py: 2 }}>MODE</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', py: 2 }}>AMOUNT</TableCell>
                                <TableCell sx={{ fontWeight: 600, color: 'text.secondary', py: 2, textAlign: 'right' }}>STATUS</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {payments.length > 0 ? (
                                payments.map((p) => (
                                    <TableRow key={p.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                        <TableCell sx={{ fontWeight: 500 }}>{p.paymentDate}</TableCell>
                                        <TableCell sx={{ fontFamily: 'monospace', color: 'text.secondary' }}>#{p.id.toString().padStart(6, '0')}</TableCell>
                                        <TableCell>{p.mode || 'ONLINE'}</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>₹{p.amount.toLocaleString()}</TableCell>
                                        <TableCell align="right">
                                            <Chip
                                                label="COMPLETED"
                                                size="small"
                                                sx={{
                                                    bgcolor: '#dcfce7',
                                                    color: '#166534',
                                                    fontWeight: 700,
                                                    borderRadius: 1
                                                }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                                        No recent transactions found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            {/* Pay Modal */}
            <Dialog
                open={payModalOpen}
                onClose={() => setPayModalOpen(false)}
                PaperProps={{
                    sx: { borderRadius: 3, width: '100%', maxWidth: 450 }
                }}
            >
                <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider', pb: 2, fontWeight: 700 }}>
                    Make a Payment
                </DialogTitle>
                <DialogContent sx={{ pt: 4 }}>
                    <Box sx={{ mb: 3, p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'primary.main', bgcolor: '#eff6ff' }}>
                        <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>CURRENT DUE AMOUNT</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 800 }}>₹{currentFee.dueFee.toLocaleString()}</Typography>
                    </Box>
                    <TextField
                        autoFocus
                        label="Enter Amount"
                        type="number"
                        fullWidth
                        value={payAmount}
                        onChange={(e) => setPayAmount(e.target.value)}
                        placeholder="₹ 0.00"
                        InputProps={{
                            startAdornment: <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>₹</Typography>
                        }}
                        sx={{ mb: 3 }}
                    />
                    <TextField
                        select
                        label="Payment Mode"
                        fullWidth
                        defaultValue="UPI"
                        helperText="Select your preferred payment method"
                    >
                        <MenuItem value="UPI">UPI (GPay/PhonePe)</MenuItem>
                        <MenuItem value="CARD">Credit/Debit Card</MenuItem>
                        <MenuItem value="NET_BANKING">Net Banking</MenuItem>
                    </TextField>
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 0 }}>
                    <Button onClick={() => setPayModalOpen(false)} sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handlePayment}
                        variant="contained"
                        disabled={!payAmount}
                        sx={{
                            flex: 1,
                            fontWeight: 700,
                            py: 1.2,
                            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
                        }}
                    >
                        Proceed to Pay
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default StudentFees;
