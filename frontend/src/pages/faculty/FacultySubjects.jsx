import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { AuthContext } from '../../auth/AuthContext';
import FacultyService from '../../services/facultyService';
import PeopleIcon from '@mui/icons-material/People';

const FacultySubjects = () => {
    const { user } = useContext(AuthContext);
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // View Students Dialog
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [students, setStudents] = useState([]);
    const [loadingStudents, setLoadingStudents] = useState(false);

    useEffect(() => {
        if (user) {
            console.log("FacultySubjects: Fetching assigned subjects...");
            FacultyService.getAssignedSubjects()
                .then(res => {
                    console.log("FacultySubjects: Fetched data:", res.data);
                    setSubjects(res.data);
                })
                .catch(err => {
                    console.error("FacultySubjects: Error fetching subjects", err);
                    setError("Failed to fetch assigned subjects.");
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    const handleViewStudents = async (subject) => {
        setSelectedSubject(subject);
        setOpenDialog(true);
        setLoadingStudents(true);
        try {
            const res = await FacultyService.getStudentsForSubject(subject.id);
            setStudents(res.data);
        } catch (err) {
            console.error(err);
            setStudents([]); // Error or empty
        } finally {
            setLoadingStudents(false);
        }
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setStudents([]);
        setSelectedSubject(null);
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                My Assigned Subjects
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: (theme) => theme.palette.grey[100] }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Code</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Subject Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Semester</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Department</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {subjects.map((subj) => (
                            <TableRow key={subj.id} hover>
                                <TableCell>{subj.code}</TableCell>
                                <TableCell>{subj.name}</TableCell>
                                <TableCell>Sem {subj.semester}</TableCell>
                                <TableCell>{subj.department?.name}</TableCell>
                                <TableCell>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        startIcon={<PeopleIcon />}
                                        onClick={() => handleViewStudents(subj)}
                                    >
                                        View Students
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {subjects.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No subjects assigned.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* View Students Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    Students for {selectedSubject?.name} ({selectedSubject?.code})
                </DialogTitle>
                <DialogContent dividers>
                    {loadingStudents ? <LinearProgress /> : (
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Roll Number</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Semester</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {students.map((student) => (
                                        <TableRow key={student.id}>
                                            <TableCell>{student.rollNumber}</TableCell>
                                            <TableCell>{student.name}</TableCell>
                                            <TableCell>{student.semester}</TableCell>
                                        </TableRow>
                                    ))}
                                    {students.length === 0 && (
                                        <TableRow><TableCell colSpan={3} align="center">No students found.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default FacultySubjects;
