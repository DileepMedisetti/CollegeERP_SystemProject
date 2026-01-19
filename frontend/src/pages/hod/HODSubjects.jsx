import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, MenuItem, Alert, LinearProgress, useTheme, Chip } from '@mui/material';
import HodService from '../../services/hodService';
import ClassIcon from '@mui/icons-material/Class';
import SchoolIcon from '@mui/icons-material/School';
import SearchIcon from '@mui/icons-material/Search';

const HODSubjects = () => {
    const theme = useTheme();
    const [subjects, setSubjects] = useState([]);
    const [facultyList, setFacultyList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterSemester, setFilterSemester] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchData();
    }, [filterSemester]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [subjRes, facRes] = await Promise.all([
                HodService.getSubjects(filterSemester || null),
                HodService.getDepartmentFaculty()
            ]);
            console.log("DEBUG: Frontend received subjects:", subjRes.data);
            setSubjects(subjRes.data);
            setFacultyList(facRes.data);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch data.");
        } finally {
            setLoading(false);
        }
    };



    // Group subjects by semester for display
    const groupedSubjects = subjects.reduce((acc, subject) => {
        const sem = subject.semester || 'Unassigned';
        if (!acc[sem]) acc[sem] = [];
        acc[sem].push(subject);
        return acc;
    }, {});

    const sortedSemesters = Object.keys(groupedSubjects).sort((a, b) => a - b);

    if (loading && !subjects.length) return <LinearProgress />;

    return (
        <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
            {/* HEADER */}
            <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'center' }, gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: -0.5, mb: 1 }}>
                        Subject Management
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Manage curriculum and faculty allocations across semesters.
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        select
                        size="small"
                        label="Filter Semester"
                        value={filterSemester}
                        onChange={(e) => setFilterSemester(e.target.value)}
                        sx={{ minWidth: 150, bgcolor: 'background.paper' }}
                    >
                        <MenuItem value="">All Semesters</MenuItem>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                            <MenuItem key={sem} value={sem}>Semester {sem}</MenuItem>
                        ))}
                    </TextField>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            {/* SUBJECT LIST GROUPED BY SEMESTER */}
            {sortedSemesters.length > 0 ? (
                sortedSemesters.map((sem) => {
                    const count = groupedSubjects[sem].length;
                    const isCompliant = count >= 5;
                    return (
                        <Paper key={sem} elevation={0} sx={{ mb: 4, overflow: 'hidden', border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
                            <Box sx={{ p: 2, bgcolor: theme.palette.grey[50], borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', mr: 'auto' }}>
                                    <ClassIcon color="primary" sx={{ mr: 1.5 }} />
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                        Semester {sem}
                                    </Typography>
                                    <Chip
                                        label={`${count}/5 Subjects`}
                                        size="small"
                                        color={isCompliant ? "success" : "error"}
                                        variant={isCompliant ? "filled" : "outlined"}
                                        sx={{ ml: 2, fontWeight: 700 }}
                                    />
                                    {!isCompliant && (
                                        <Typography variant="caption" color="error" sx={{ ml: 2, fontWeight: 600 }}>
                                            Min 5 subjects required for academic activities.
                                        </Typography>
                                    )}
                                </Box>
                            </Box>
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary', width: '10%' }}>CODE</TableCell>
                                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary', width: '35%' }}>SUBJECT NAME</TableCell>
                                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary', width: '10%' }}>CREDITS</TableCell>
                                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary', width: '30%' }}>ASSIGNED FACULTY</TableCell>
                                            <TableCell sx={{ fontWeight: 600, color: 'text.secondary', width: '15%' }}>STATUS</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {groupedSubjects[sem].map((subj) => (
                                            <TableRow key={subj.id} hover>
                                                <TableCell>
                                                    <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, bgcolor: 'grey.100', display: 'inline-block', px: 1, borderRadius: 1 }}>
                                                        {subj.code}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell sx={{ fontWeight: 600 }}>{subj.name}</TableCell>
                                                <TableCell>{subj.credits || '-'}</TableCell>
                                                <TableCell>
                                                    {subj.faculty ? (
                                                        <Chip icon={<SchoolIcon fontSize="small" />} label={subj.faculty.name} variant="outlined" size="small" color="primary" />
                                                    ) : (
                                                        <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>Unassigned</Typography>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Chip label="Active" size="small" color="success" sx={{ height: 24 }} />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                    );
                })
            ) : (
                <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}>
                    <SearchIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
                    <Typography variant="h6" color="text.secondary">No subjects found.</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Please ensure you create at least 5 subjects per semester manually.
                    </Typography>
                </Paper>
            )}
        </Box>
    );
};

export default HODSubjects;
