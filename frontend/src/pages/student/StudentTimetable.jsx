import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip } from '@mui/material';
import StudentService from '../../services/studentService'; // Ensure this service has getTimetable
import { AuthContext } from '../../auth/AuthContext';
import DateRangeIcon from '@mui/icons-material/DateRange';

const StudentTimetable = () => {
    const { user } = useContext(AuthContext);
    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            // Using axios directly if service method not added yet or verify service file
            StudentService.getTimetable(user.id)
                .then(res => {
                    console.log("DEBUG: Timetable API Response:", res.data); // Debug log
                    setTimetable(Array.isArray(res.data) ? res.data : []);
                })
                .catch(err => {
                    console.error(err);
                    setError('Failed to fetch timetable.');
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <DateRangeIcon color="primary" /> Weekly Timetable
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Day</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Faculty</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Room/Details</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {timetable.length === 0 ? (
                            <TableRow><TableCell colSpan={5} align="center">No timetable scheduled.</TableCell></TableRow>
                        ) : (
                            days.map(day => {
                                const dayClasses = timetable.filter(t => t.dayOfWeek === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
                                if (dayClasses.length === 0) return null;

                                return (
                                    <React.Fragment key={day}>
                                        {dayClasses.map((item, index) => (
                                            <TableRow key={item.id} sx={{ bgcolor: day === today ? '#eff6ff' : 'inherit' }}>
                                                {index === 0 && (
                                                    <TableCell rowSpan={dayClasses.length} sx={{ fontWeight: 'bold', borderRight: '1px solid #e0e0e0', verticalAlign: 'top' }}>
                                                        {day}
                                                        {day === today && <Chip label="TODAY" color="primary" size="small" sx={{ ml: 1, display: 'block', mt: 0.5 }} />}
                                                    </TableCell>
                                                )}
                                                <TableCell>{item.startTime} - {item.endTime}</TableCell>
                                                <TableCell sx={{ fontWeight: 500 }}>{item.subject?.name}</TableCell>
                                                <TableCell>{item.faculty?.name}</TableCell>
                                                <TableCell color="text.secondary">Classroom</TableCell>
                                            </TableRow>
                                        ))}
                                    </React.Fragment>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default StudentTimetable;
