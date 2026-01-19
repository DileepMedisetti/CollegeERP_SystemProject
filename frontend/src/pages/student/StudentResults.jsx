import React, { useEffect, useState, useContext } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, Chip } from '@mui/material';
import StudentService from '../../services/studentService';
import { AuthContext } from '../../auth/AuthContext';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const StudentResults = () => {
    const { user } = useContext(AuthContext);
    const [marks, setMarks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (user?.id) {
            StudentService.getMyMarks(user.id)
                .then(res => setMarks(res.data))
                .catch(err => {
                    console.error(err);
                    setError('Failed to fetch marks.');
                })
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmojiEventsIcon color="secondary" /> My Results
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Internal (40)</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>External (60)</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Total (100)</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Result</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {marks.map((mark) => {
                            const isPass = mark.total >= 40; // Assuming 40 is pass
                            return (
                                <TableRow key={mark.id} hover>
                                    <TableCell sx={{ fontWeight: 500 }}>{mark.subject?.name}</TableCell>
                                    <TableCell align="center">{mark.internalMarks}</TableCell>
                                    <TableCell align="center">{mark.externalMarks}</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 'bold' }}>{mark.total}</TableCell>
                                    <TableCell align="center">
                                        <Chip
                                            label={isPass ? "PASS" : "FAIL"}
                                            color={isPass ? "success" : "error"}
                                            size="small"
                                            variant={isPass ? "filled" : "outlined"}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                        {marks.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No results declared yet.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default StudentResults;
