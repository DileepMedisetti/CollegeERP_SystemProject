import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Button, MenuItem, TextField, Switch, FormControlLabel } from '@mui/material';
import { AuthContext } from '../../auth/AuthContext';
import FacultyService from '../../services/facultyService';
import SaveIcon from '@mui/icons-material/Save';

const FacultyAttendance = () => {
    const { user } = useContext(AuthContext);
    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState('');
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

    // List of students with their attendance status
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            console.log("FacultyAttendance: Fetching subjects...");
            FacultyService.getAssignedSubjects()
                .then(res => setSubjects(res.data))
                .catch(err => {
                    console.error("FacultyAttendance: Error fetching subjects", err);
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
            // Initialize attendance as Present (true) by default
            const studentData = res.data.map(s => ({
                id: s.id,
                rollNumber: s.rollNumber,
                name: s.name,
                status: 'P' // Default Present
            }));
            setStudents(studentData);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch students.");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = (index) => {
        const updated = [...students];
        updated[index].status = updated[index].status === 'P' ? 'A' : 'P';
        setStudents(updated);
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        setSuccess('');
        setError('');

        // Prepare data for each student
        // The API probably expects one record at a time or a bulk list?
        // The implementation plan said: Attendance Entry Page.
        // The FacultyController has: markAttendance(@RequestBody Attendance attendance) - single entry.
        // This is inefficient for bulk. Ideally we need bulk API.
        // But let's stick to loop for now or simple solution.
        // Actually, let's assume we loop and send requests, or just handle one day.

        try {
            const promises = students.map(student => {
                const payload = {
                    student: { id: student.id },
                    subject: { id: selectedSubject },
                    date: attendanceDate,
                    status: student.status
                };
                return FacultyService.markAttendance(payload);
            });

            await Promise.all(promises);
            setSuccess("Attendance marked successfully!");
            setTimeout(() => setSuccess(''), 3000);
            // Reset?
        } catch (err) {
            console.error(err);
            setError("Failed to submit attendance.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading && subjects.length === 0) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Mark Attendance
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                <TextField
                    select
                    label="Select Subject"
                    value={selectedSubject}
                    onChange={(e) => handleSubjectChange(e.target.value)}
                    sx={{ minWidth: 200 }}
                >
                    {subjects.map((s) => (
                        <MenuItem key={s.id} value={s.id}>{s.name} ({s.code})</MenuItem>
                    ))}
                </TextField>

                <TextField
                    type="date"
                    label="Date"
                    InputLabelProps={{ shrink: true }}
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                />
            </Box>

            {selectedSubject && (
                <>
                    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2, mb: 2 }}>
                        <Table>
                            <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Roll Number</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {students.map((student, index) => (
                                    <TableRow key={student.id} hover>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell>{student.name}</TableCell>
                                        <TableCell align="center">
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={student.status === 'P'}
                                                        onChange={() => handleStatusChange(index)}
                                                        color="success"
                                                    />
                                                }
                                                label={student.status === 'P' ? "Present" : "Absent"}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {students.length === 0 && (
                                    <TableRow><TableCell colSpan={3} align="center">No students found for this subject.</TableCell></TableRow>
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
                        {submitting ? 'Submitting...' : 'Submit Attendance'}
                    </Button>
                </>
            )}
        </Box>
    );
};

export default FacultyAttendance;
