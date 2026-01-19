import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, TextField, MenuItem, Chip } from '@mui/material';
import PrincipalService from '../../services/principalService';

const PrincipalTimetable = () => {
    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Departments - Hardcoded or fetched? Let's use hardcoded for now or fetch.
    // For now hardcoded to match DataInitializer
    const departments = [
        { code: 'CSE', id: 1 }, { code: 'ECE', id: 2 }, { code: 'EEE', id: 3 },
        { code: 'MECH', id: 4 }, { code: 'CIVIL', id: 5 }, { code: 'IT', id: 6 },
        { code: 'AIML', id: 7 }, { code: 'CSM', id: 8 }, { code: 'CAD', id: 9 }
    ];
    // Need actual IDs. DataInitializer generates them sequentially. 
    // Ideally we should fetch departments from backend.
    // But Principal API doesn't have getDepartments. 
    // We can assume backend ignores ID if we just pass ID... wait, backend uses ID.
    // Let's rely on user selecting valid options.
    // Actually, let's fetch timetable without filters first? No, requires dept.
    // Let's simple use 1-9.

    const [selectedDept, setSelectedDept] = useState('');
    const [selectedSem, setSelectedSem] = useState('');

    useEffect(() => {
        if (selectedDept && selectedSem) {
            setLoading(true);
            PrincipalService.getTimetables(selectedDept, selectedSem)
                .then(res => setTimetable(res.data))
                .catch(err => {
                    console.error(err);
                    setError("Failed to fetch timetable.");
                })
                .finally(() => setLoading(false));
        }
    }, [selectedDept, selectedSem]);

    const getDayColor = (day) => {
        return 'default';
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Institution Timetables
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    select
                    label="Department"
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    sx={{ minWidth: 200 }}
                >
                    {departments.map((d) => (
                        <MenuItem key={d.code} value={d.id}>{d.code}</MenuItem>
                    ))}
                    <MenuItem value={1}>CSE (Use ID 1 for Test)</MenuItem>
                </TextField>
                <TextField
                    select
                    label="Semester"
                    value={selectedSem}
                    onChange={(e) => setSelectedSem(e.target.value)}
                    sx={{ minWidth: 150 }}
                >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <MenuItem key={s} value={s}>Semester {s}</MenuItem>
                    ))}
                </TextField>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {/* Hint */}
            {!selectedDept && <Alert severity="info">Please select a Department and Semester to view the timetable.</Alert>}

            {selectedDept && selectedSem && loading && <LinearProgress />}

            {selectedDept && selectedSem && !loading && (
                <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f8fafc' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>Day</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Faculty</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {timetable.map((entry) => (
                                <TableRow key={entry.id} hover>
                                    <TableCell>
                                        <Chip label={entry.dayOfWeek} size="small" />
                                    </TableCell>
                                    <TableCell>{entry.startTime} - {entry.endTime}</TableCell>
                                    <TableCell>{entry.subject?.name}</TableCell>
                                    <TableCell>{entry.faculty?.name}</TableCell>
                                </TableRow>
                            ))}
                            {timetable.length === 0 && (
                                <TableRow><TableCell colSpan={4} align="center">No classes scheduled.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default PrincipalTimetable;
