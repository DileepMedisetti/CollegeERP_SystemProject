import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosConfig';
import {
    Container, Typography, Paper, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Button, Alert, Box, Chip
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const FacultyApprovals = () => {
    const [pendingFaculty, setPendingFaculty] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPendingFaculty();
    }, []);

    const fetchPendingFaculty = () => {
        axios.get('/hod/faculty/pending')
            .then(response => {
                setPendingFaculty(response.data);
            })
            .catch(err => {
                console.error("Error fetching pending faculty:", err);
                setError("Failed to load pending faculty list.");
            });
    };

    const handleApprove = (id) => {
        axios.post(`/hod/faculty/approve/${id}`)
            .then(() => {
                setMessage("Faculty approved successfully.");
                fetchPendingFaculty();
                setTimeout(() => setMessage(''), 3000);
            })
            .catch(err => {
                console.error("Error approving faculty:", err);
                setError(err.response?.data || "Failed to approve faculty.");
                setTimeout(() => setError(''), 3000);
            });
    };

    const handleReject = (id) => {
        if (!window.confirm("Are you sure you want to reject this faculty?")) return;

        axios.post(`/hod/faculty/reject/${id}`)
            .then(() => {
                setMessage("Faculty rejected.");
                fetchPendingFaculty();
                setTimeout(() => setMessage(''), 3000);
            })
            .catch(err => {
                console.error("Error rejecting faculty:", err);
                setError(err.response?.data || "Failed to reject faculty.");
                setTimeout(() => setError(''), 3000);
            });
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
                Faculty Approvals
            </Typography>

            {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper sx={{ width: '100%', overflow: 'hidden', mt: 3 }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                <TableCell><strong>Name</strong></TableCell>
                                <TableCell><strong>Email</strong></TableCell>
                                <TableCell><strong>Department</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell align="center"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {pendingFaculty.length > 0 ? (
                                pendingFaculty.map((faculty) => (
                                    <TableRow key={faculty.id} hover>
                                        <TableCell>{faculty.name || faculty.user?.username}</TableCell>
                                        <TableCell>{faculty.user?.email}</TableCell>
                                        <TableCell>{faculty.department?.name}</TableCell>
                                        <TableCell>
                                            <Chip label="PENDING" color="warning" size="small" />
                                        </TableCell>
                                        <TableCell align="center">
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
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                        <Typography color="text.secondary">
                                            No pending approvals found.
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
};

export default FacultyApprovals;
