import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Alert, LinearProgress, Chip } from '@mui/material';
import HodService from '../../services/hodService';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const HODFacultyApprovals = () => {
    const [facultyList, setFacultyList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        fetchPendingFaculty();
    }, []);

    const fetchPendingFaculty = () => {
        setLoading(true);
        HodService.getPendingFaculty()
            .then(res => setFacultyList(res.data))
            .catch(err => setError("Failed to fetch pending faculty."))
            .finally(() => setLoading(false));
    };

    const handleApprove = (id) => {
        HodService.approveFaculty(id)
            .then(() => {
                setSuccessMessage("Faculty approved successfully!");
                fetchPendingFaculty(); // Refresh list
                setTimeout(() => setSuccessMessage(''), 3000);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to approve faculty.");
            });
    };

    const handleReject = (id) => {
        if (window.confirm("Are you sure you want to reject this faculty registration?")) {
            HodService.rejectFaculty(id)
                .then(() => {
                    setSuccessMessage("Faculty rejected.");
                    fetchPendingFaculty(); // Refresh list
                    setTimeout(() => setSuccessMessage(''), 3000);
                })
                .catch(err => {
                    console.error(err);
                    setError("Failed to reject faculty.");
                });
        }
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Pending Faculty Approvals
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: (theme) => theme.palette.grey[100] }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Email</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Department</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {facultyList.map((faculty) => (
                            <TableRow key={faculty.id} hover>
                                <TableCell>{faculty.name}</TableCell>
                                <TableCell>{faculty.user?.email}</TableCell>
                                <TableCell>{faculty.department?.name}</TableCell>
                                <TableCell>
                                    <Chip label={faculty.status} color="warning" size="small" />
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        size="small"
                                        startIcon={<CheckCircleIcon />}
                                        onClick={() => handleApprove(faculty.id)}
                                        sx={{ mr: 1 }}
                                    >
                                        Approve
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        startIcon={<CancelIcon />}
                                        onClick={() => handleReject(faculty.id)}
                                    >
                                        Reject
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {facultyList.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No pending approvals.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default HODFacultyApprovals;
