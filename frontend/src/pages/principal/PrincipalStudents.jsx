import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, TextField, InputAdornment, Chip, TablePagination, MenuItem } from '@mui/material';
import PrincipalService from '../../services/principalService';
import SearchIcon from '@mui/icons-material/Search';

const PrincipalStudents = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Search & Filters
    const [searchQuery, setSearchQuery] = useState('');
    const [feeFilter, setFeeFilter] = useState('ALL'); // ALL, PAID, PENDING

    // Pagination
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    useEffect(() => {
        PrincipalService.getAllStudents()
            .then(res => {
                setStudents(res.data);
                setFilteredStudents(res.data);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to fetch students.");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        applyFilters(searchQuery, feeFilter, students);
    }, [searchQuery, feeFilter, students]); // Re-run when filters change or students data changes

    const applyFilters = (query, feeStatus, data) => {
        let filtered = data;

        // 1. Fee Filter
        if (feeStatus !== 'ALL') {
            filtered = filtered.filter(s => s.feeStatus === feeStatus);
        }

        // 2. Text Search
        if (query) {
            const lowerQuery = query.toLowerCase();
            filtered = filtered.filter(s =>
                s.name.toLowerCase().includes(lowerQuery) ||
                s.rollNumber.toLowerCase().includes(lowerQuery) ||
                s.departmentCode.toLowerCase().includes(lowerQuery)
            );
        }

        setFilteredStudents(filtered);
        setPage(0); // Reset to first page on filter change
    };

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    Student Directory
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <TextField
                        size="small"
                        placeholder="Search by Name, Roll No, Dept..."
                        value={searchQuery}
                        onChange={handleSearch}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ width: 300 }}
                    />
                    <TextField
                        select
                        size="small"
                        label="Fee Status"
                        value={feeFilter}
                        onChange={(e) => setFeeFilter(e.target.value)}
                        sx={{ width: 150 }}
                    >
                        <MenuItem value="ALL">All</MenuItem>
                        <MenuItem value="PAID">Paid</MenuItem>
                        <MenuItem value="PENDING">Pending</MenuItem>
                    </TextField>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2, maxHeight: '70vh' }}>
                <Table stickyHeader>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Roll Number</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Department</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Semester</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Fee Status</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Paid</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Due</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredStudents
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((student) => (
                                <TableRow key={student.id} hover>
                                    <TableCell>{student.rollNumber}</TableCell>
                                    <TableCell>{student.name}</TableCell>
                                    <TableCell>{student.departmentCode}</TableCell>
                                    <TableCell>{student.semester}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={student.feeStatus}
                                            color={student.feeStatus === 'PAID' ? 'success' : 'error'}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>{formatCurrency(student.paidAmount)}</TableCell>
                                    <TableCell sx={{ color: 'error.main', fontWeight: 'bold' }}>
                                        {formatCurrency(student.dueAmount)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        {filteredStudents.length === 0 && (
                            <TableRow><TableCell colSpan={4} align="center">No students found.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[10, 25, 50]}
                component="div"
                count={filteredStudents.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Box>
    );
};

export default PrincipalStudents;
