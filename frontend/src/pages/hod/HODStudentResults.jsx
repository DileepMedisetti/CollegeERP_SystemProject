import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip, TextField } from '@mui/material';
import HodService from '../../services/hodService';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const HODStudentResults = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        HodService.getStudentResults()
            .then(res => {
                setStudents(res.data);
                setFilteredStudents(res.data);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to fetch student result data.");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const lowerSearch = search.toLowerCase();
        const filtered = students.filter(s =>
            s.studentName.toLowerCase().includes(lowerSearch) ||
            s.rollNumber.toLowerCase().includes(lowerSearch)
        );
        setFilteredStudents(filtered);
    }, [search, students]);

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Department Results Monitoring
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Box sx={{ mb: 3 }}>
                <TextField
                    label="Search by Name or Roll Number"
                    variant="outlined"
                    fullWidth
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </Box>

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Roll Number</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Student Name</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Semester</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Result</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Backlogs</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredStudents.map((student, index) => (
                            <TableRow key={index} hover>
                                <TableCell>{student.rollNumber}</TableCell>
                                <TableCell>{student.studentName}</TableCell>
                                <TableCell align="center">{student.semester}</TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={student.result}
                                        color={student.result === 'PASS' ? 'success' : 'error'}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={student.backlogs}
                                        color={student.backlogs > 0 ? 'warning' : 'default'}
                                        size="small"
                                        variant={student.backlogs > 0 ? 'filled' : 'outlined'}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                        {filteredStudents.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No student records found.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default HODStudentResults;
