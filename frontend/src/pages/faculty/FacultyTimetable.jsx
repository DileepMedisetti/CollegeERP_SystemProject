import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip } from '@mui/material';
import { AuthContext } from '../../auth/AuthContext';
import FacultyService from '../../services/facultyService';
import DateRangeIcon from '@mui/icons-material/DateRange';

const FacultyTimetable = () => {
    const { user } = useContext(AuthContext);
    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            console.log("FacultyTimetable: Fetching timetable...");
            FacultyService.getTimetable()
                .then(res => setTimetable(res.data))
                .catch(err => {
                    console.error("FacultyTimetable: Error fetching timetable", err);
                    setError("Failed to fetch timetable.");
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    const getDayColor = (day) => {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
        return day === today ? 'primary' : 'default';
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                My Timetable
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Day</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Code</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Class</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {timetable.map((entry) => (
                            <TableRow key={entry.id} hover>
                                <TableCell>
                                    <Chip label={entry.dayOfWeek} color={getDayColor(entry.dayOfWeek)} size="small" />
                                </TableCell>
                                <TableCell>{entry.startTime} - {entry.endTime}</TableCell>
                                <TableCell>{entry.subject?.name}</TableCell>
                                <TableCell>{entry.subject?.code}</TableCell>
                                <TableCell>{entry.department?.code} - Sem {entry.semester}</TableCell>
                            </TableRow>
                        ))}
                        {timetable.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No classes scheduled.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default FacultyTimetable;
