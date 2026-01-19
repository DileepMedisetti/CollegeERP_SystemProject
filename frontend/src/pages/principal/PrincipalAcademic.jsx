import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert } from '@mui/material';
import PrincipalService from '../../services/principalService';

const PrincipalAcademic = () => {
    const [academicStats, setAcademicStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        PrincipalService.getAcademicStats()
            .then(res => setAcademicStats(res.data))
            .catch(err => {
                console.error(err);
                setError("Failed to fetch academic stats.");
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Department Academic Performance
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Total Students</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'green' }}>Pass Count</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'red' }}>Fail / Backlogs</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Pass %</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {academicStats.map((dept) => (
                            <TableRow key={dept.departmentCode} hover>
                                <TableCell>{dept.departmentName} ({dept.departmentCode})</TableCell>
                                <TableCell>{dept.totalStudents}</TableCell>
                                <TableCell>{dept.passCount}</TableCell>
                                <TableCell>{dept.failCount}</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', color: dept.passPercentage > 75 ? 'green' : 'orange' }}>
                                    {dept.passPercentage}%
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default PrincipalAcademic;
