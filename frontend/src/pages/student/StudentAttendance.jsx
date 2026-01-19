import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert } from '@mui/material';
import StudentService from '../../services/studentService';
import { AuthContext } from '../../auth/AuthContext';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const StudentAttendance = () => {
    const { user } = useContext(AuthContext);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            StudentService.getMyAttendance(user.id)
                .then(res => setAttendance(res.data))
                .catch(err => setError('Failed to fetch attendance.'))
                .finally(() => setLoading(false));
        }
    }, [user]);

    // Process Attendance Data
    const subjectWise = {};
    attendance.forEach(record => {
        const subName = record.subject?.name || 'Unknown';
        if (!subjectWise[subName]) {
            subjectWise[subName] = { total: 0, present: 0 };
        }
        subjectWise[subName].total++;
        if (record.status === 'P') {
            subjectWise[subName].present++;
        }
    });

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckCircleIcon color="primary" /> My Attendance
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Subject Name</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Total Classes</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', color: 'success.main' }}>Present</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', color: 'error.main' }}>Absent</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Percentage</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {Object.entries(subjectWise).map(([subject, stats]) => {
                            const percentage = stats.total > 0 ? ((stats.present / stats.total) * 100).toFixed(1) : 0;
                            return (
                                <TableRow key={subject} hover>
                                    <TableCell sx={{ fontWeight: 500 }}>{subject}</TableCell>
                                    <TableCell align="center">{stats.total}</TableCell>
                                    <TableCell align="center" sx={{ color: 'success.main', fontWeight: 'bold' }}>{stats.present}</TableCell>
                                    <TableCell align="center" sx={{ color: 'error.main', fontWeight: 'bold' }}>{stats.total - stats.present}</TableCell>
                                    <TableCell align="center">
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Typography variant="body2" sx={{ mr: 1, fontWeight: 'bold' }}>{percentage}%</Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={Number(percentage)}
                                                color={percentage < 75 ? "error" : "success"}
                                                sx={{ width: 60, height: 6, borderRadius: 1 }}
                                            />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                        {Object.keys(subjectWise).length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} align="center">No attendance records found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default StudentAttendance;
