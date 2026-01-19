import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Button, MenuItem, TextField } from '@mui/material';
import { AuthContext } from '../../auth/AuthContext';
import FacultyService from '../../services/facultyService';
import SaveIcon from '@mui/icons-material/Save';

const FacultyMarks = () => {
    const { user } = useContext(AuthContext);
    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState('');

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            console.log("FacultyMarks: Fetching subjects...");
            FacultyService.getAssignedSubjects()
                .then(res => setSubjects(res.data))
                .catch(err => {
                    console.error("FacultyMarks: Error fetching subjects", err);
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    const handleSubjectChange = async (subjectId) => {
        setSelectedSubject(subjectId);
        setStudents([]); // Clear previous
        if (!subjectId) return;

        setLoading(true);
        try {
            const res = await FacultyService.getStudentsForSubject(subjectId);
            // Initialize marks as empty
            const studentData = res.data.map(s => ({
                id: s.id,
                rollNumber: s.rollNumber,
                name: s.name,
                internalMarks: '',
                externalMarks: ''
            }));
            setStudents(studentData);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch students.");
        } finally {
            setLoading(false);
        }
    };

    const handleMarkChange = (index, field, value) => {
        const updated = [...students];
        updated[index][field] = value;
        setStudents(updated);
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        setSuccess('');
        setError('');

        // Validate
        const invalid = students.some(s => {
            if (s.internalMarks && (s.internalMarks < 0 || s.internalMarks > 40)) return true;
            if (s.externalMarks && (s.externalMarks < 0 || s.externalMarks > 60)) return true;
            return false;
        });

        if (invalid) {
            setError("Invalid marks detected. Internal must be 0-40, External 0-60.");
            setSubmitting(false);
            return;
        }

        try {
            // In a real app, bulk upload is better. Here we iterate.
            const promises = students.map(student => {
                // Only send if marks are entered
                if (student.internalMarks !== '' && student.externalMarks !== '') {
                    const payload = {
                        student: { id: student.id },
                        subject: { id: selectedSubject },
                        internalMarks: parseInt(student.internalMarks),
                        externalMarks: parseInt(student.externalMarks)
                    };
                    return FacultyService.uploadMarks(payload);
                }
                return Promise.resolve();
            });

            await Promise.all(promises);
            setSuccess("Marks uploaded successfully!");
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error(err);
            setError("Failed to upload marks.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading && subjects.length === 0) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Enter Student Marks
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    select
                    label="Select Subject"
                    value={selectedSubject}
                    onChange={(e) => handleSubjectChange(e.target.value)}
                    sx={{ minWidth: 300 }}
                >
                    {subjects.map((s) => (
                        <MenuItem key={s.id} value={s.id}>{s.name} ({s.code})</MenuItem>
                    ))}
                </TextField>
            </Box>

            {selectedSubject && (
                <>
                    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2, mb: 2 }}>
                        <Table>
                            <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Roll Number</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} width={150}>Internal (40)</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} width={150}>External (60)</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {students.map((student, index) => (
                                    <TableRow key={student.id} hover>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell>{student.name}</TableCell>
                                        <TableCell>
                                            <TextField
                                                type="number"
                                                size="small"
                                                value={student.internalMarks}
                                                onChange={(e) => handleMarkChange(index, 'internalMarks', e.target.value)}
                                                inputProps={{ min: 0, max: 40 }}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <TextField
                                                type="number"
                                                size="small"
                                                value={student.externalMarks}
                                                onChange={(e) => handleMarkChange(index, 'externalMarks', e.target.value)}
                                                inputProps={{ min: 0, max: 60 }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {students.length === 0 && (
                                    <TableRow><TableCell colSpan={4} align="center">No students found for this subject.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        startIcon={<SaveIcon />}
                        onClick={handleSubmit}
                        disabled={submitting || students.length === 0}
                    >
                        {submitting ? 'Submitting...' : 'Save Marks'}
                    </Button>
                </>
            )}
        </Box>
    );
};

export default FacultyMarks;
