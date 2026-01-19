import React, { useState, useEffect } from 'react';
import {
    Box, Typography, Paper, Grid, FormControl, InputLabel, Select, MenuItem,
    Accordion, AccordionSummary, AccordionDetails, Button, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog,
    DialogTitle, DialogContent, DialogActions, TextField, Alert, Chip, CircularProgress
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import AdminService from '../../services/adminService';

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

const SubjectList = () => {
    const [departments, setDepartments] = useState([]);
    const [selectedDept, setSelectedDept] = useState('');
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [newSubject, setNewSubject] = useState({ name: '', code: '', semester: 1 });
    const [dialogError, setDialogError] = useState('');

    useEffect(() => {
        fetchDepartments();
    }, []);

    useEffect(() => {
        if (selectedDept) {
            fetchSubjects(selectedDept);
        } else {
            setSubjects([]);
        }
    }, [selectedDept]);

    const fetchDepartments = () => {
        AdminService.getAllDepartments()
            .then(res => setDepartments(res.data))
            .catch(err => console.error(err));
    };

    const fetchSubjects = (deptId) => {
        setLoading(true);
        AdminService.getSubjects(deptId)
            .then(res => {
                setSubjects(res.data);
                setError('');
            })
            .catch(err => {
                console.error(err);
                setError('Failed to fetch subjects.');
            })
            .finally(() => setLoading(false));
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this subject?')) {
            AdminService.deleteSubject(id)
                .then(() => fetchSubjects(selectedDept))
                .catch(err => alert('Failed to delete subject.'));
        }
    };

    const handleAddSubject = () => {
        setDialogError('');
        if (!newSubject.name || !newSubject.code) {
            setDialogError('Name and Code are required.');
            return;
        }

        AdminService.addSubject(selectedDept, newSubject)
            .then(() => {
                setOpenDialog(false);
                setNewSubject({ name: '', code: '', semester: 1 });
                fetchSubjects(selectedDept);
            })
            .catch(err => {
                const msg = err.response?.data?.message || 'Failed to add subject.';
                setDialogError(msg);
            });
    };

    const getSubjectsBySem = (sem) => subjects.filter(s => s.semester === sem);

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: '#1e293b' }}>
                Subject Management
            </Typography>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <FormControl fullWidth>
                            <InputLabel>Select Department</InputLabel>
                            <Select
                                value={selectedDept}
                                label="Select Department"
                                onChange={(e) => setSelectedDept(e.target.value)}
                            >
                                {departments.map(dept => (
                                    <MenuItem key={dept.id} value={dept.id}>
                                        {dept.name} ({dept.code})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            {loading && <CircularProgress />}
            {error && <Alert severity="error">{error}</Alert>}

            {selectedDept && !loading && (
                <Box>
                    {semesters.map(sem => {
                        const semSubjects = getSubjectsBySem(sem);
                        const count = semSubjects.length;
                        const isWarning = count < 5;

                        return (
                            <Accordion key={sem} defaultExpanded={sem === 1}>
                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between', pr: 2 }}>
                                        <Typography variant="h6">Semester {sem}</Typography>
                                        <Box>
                                            <Chip
                                                label={`${count} Subjects`}
                                                color={isWarning ? "error" : "success"}
                                                size="small"
                                                sx={{ mr: 2 }}
                                            />
                                            {isWarning && (
                                                <Typography variant="caption" color="error" sx={{ fontWeight: 'bold' }}>
                                                    Min 5 Required!
                                                </Typography>
                                            )}
                                        </Box>
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails>
                                    {isWarning && (
                                        <Alert severity="warning" sx={{ mb: 2 }}>
                                            Each semester must have at least 5 branch-relevant subjects. Current count: {count}.
                                        </Alert>
                                    )}

                                    <Button
                                        startIcon={<AddIcon />}
                                        variant="outlined"
                                        size="small"
                                        sx={{ mb: 2 }}
                                        onClick={() => {
                                            setNewSubject({ ...newSubject, semester: sem });
                                            setOpenDialog(true);
                                        }}
                                    >
                                        Add Subject to Sem {sem}
                                    </Button>

                                    {count > 0 ? (
                                        <TableContainer component={Paper} variant="outlined">
                                            <Table size="small">
                                                <TableHead>
                                                    <TableRow>
                                                        <TableCell>Code</TableCell>
                                                        <TableCell>Subject Name</TableCell>
                                                        <TableCell align="right">Actions</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {semSubjects.map(sub => (
                                                        <TableRow key={sub.id}>
                                                            <TableCell sx={{ fontWeight: 'bold' }}>{sub.code}</TableCell>
                                                            <TableCell>{sub.name}</TableCell>
                                                            <TableCell align="right">
                                                                <IconButton color="error" size="small" onClick={() => handleDelete(sub.id)}>
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    ) : (
                                        <Typography color="text.secondary" sx={{ fontStyle: 'italic', mt: 1 }}>
                                            No subjects found for this semester.
                                        </Typography>
                                    )}
                                </AccordionDetails>
                            </Accordion>
                        );
                    })}
                </Box>
            )}

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
                <DialogTitle>Add Subject (Sem {newSubject.semester})</DialogTitle>
                <DialogContent>
                    {dialogError && <Alert severity="error" sx={{ mb: 2, mt: 1 }}>{dialogError}</Alert>}
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Subject Name"
                        fullWidth
                        value={newSubject.name}
                        onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Subject Code"
                        fullWidth
                        value={newSubject.code}
                        onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value })}
                        helperText="Must be unique across the system"
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button onClick={handleAddSubject} variant="contained">Add</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default SubjectList;
