import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Alert, LinearProgress } from '@mui/material';
import HodService from '../../services/hodService';
import AddIcon from '@mui/icons-material/Add';

const HODTimetable = () => {
    // Basic implementation for Timetable creation
    // In a full app, this would be a complex calendar view, but for now we follow the requirement: Create & Post
    const [loading, setLoading] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);
    const [subjects, setSubjects] = useState([]);
    const [facultyList, setFacultyList] = useState([]); // Needed if we select faculty directly, or implied by subject

    // For simplicity, we assume we select a Subject, and the Faculty is auto-picked or overridden?
    // Requirement: Timetable Creation: ... Subject, Faculty.

    const [entry, setEntry] = useState({
        dayOfWeek: 'MONDAY',
        startTime: '09:00',
        endTime: '10:00',
        semester: 1,
        subject: { id: '' },
        faculty: { id: '' } // Optional override or required?
    });

    const [message, setMessage] = useState('');

    useEffect(() => {
        // Load subjects and faculty for the dropdowns
        const loadData = async () => {
            try {
                const [subjRes, facRes] = await Promise.all([
                    HodService.getSubjects(),
                    HodService.getDepartmentFaculty()
                ]);
                setSubjects(subjRes.data);
                setFacultyList(facRes.data);
            } catch (e) { console.error(e); }
        };
        loadData();
    }, []);

    const handleCreate = async () => {
        setLoading(true);
        try {
            await HodService.createTimetable(entry);
            setMessage("Timetable entry created successfully!");
            setOpenDialog(false);
        } catch (err) {
            console.error(err);
            setMessage("Failed to create timetable entry.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Timetable Management</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>
                    Add Timetable Entry
                </Button>
            </Box>

            {message && <Alert severity="info" sx={{ mb: 2 }}>{message}</Alert>}

            <Typography variant="body1">
                Use the "Add Timetable Entry" button to schedule classes.
                Existing entries can be viewed on the student/faculty dashboards.
            </Typography>

            {/* Create Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add Timetable Entry</DialogTitle>
                <DialogContent>
                    <TextField
                        select
                        margin="dense"
                        label="Day of Week"
                        fullWidth
                        value={entry.dayOfWeek}
                        onChange={(e) => setEntry({ ...entry, dayOfWeek: e.target.value })}
                    >
                        {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'].map(d => (
                            <MenuItem key={d} value={d}>{d}</MenuItem>
                        ))}
                    </TextField>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            margin="dense"
                            label="Start Time"
                            type="time"
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            value={entry.startTime}
                            onChange={(e) => setEntry({ ...entry, startTime: e.target.value })}
                        />
                        <TextField
                            margin="dense"
                            label="End Time"
                            type="time"
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            value={entry.endTime}
                            onChange={(e) => setEntry({ ...entry, endTime: e.target.value })}
                        />
                    </Box>

                    <TextField
                        margin="dense"
                        label="Semester"
                        type="number"
                        fullWidth
                        value={entry.semester}
                        onChange={(e) => setEntry({ ...entry, semester: parseInt(e.target.value) })}
                    />

                    <TextField
                        select
                        margin="dense"
                        label="Subject"
                        fullWidth
                        value={entry.subject.id}
                        onChange={(e) => setEntry({ ...entry, subject: { id: e.target.value } })}
                    >
                        {subjects.map((s) => (
                            <MenuItem key={s.id} value={s.id}>{s.name} ({s.code})</MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        margin="dense"
                        label="Faculty"
                        fullWidth
                        value={entry.faculty.id}
                        onChange={(e) => setEntry({ ...entry, faculty: { id: e.target.value } })}
                    >
                        {facultyList.map((f) => (
                            <MenuItem key={f.id} value={f.id}>{f.name}</MenuItem>
                        ))}
                    </TextField>

                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button onClick={handleCreate} variant="contained" disabled={loading}>
                        {loading ? 'Creating...' : 'Create'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default HODTimetable;
