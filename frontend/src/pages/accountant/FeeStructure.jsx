import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Alert, TextField, InputAdornment, Chip, TablePagination, MenuItem, Button } from '@mui/material';
import AccountantService from '../../services/accountantService';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';

const StudentFees = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [searchQuery, setSearchQuery] = useState('');
    const [feeFilter, setFeeFilter] = useState('ALL');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const navigate = useNavigate();

    useEffect(() => {
        AccountantService.getAllStudentFees()
            .then(res => {
                setStudents(res.data);
                setFilteredStudents(res.data);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to fetch student fees.");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        applyFilters(searchQuery, feeFilter, students);
    }, [searchQuery, feeFilter, students]);

    const applyFilters = (query, feeStatus, data) => {
        let filtered = data;
        if (feeStatus !== 'ALL') {
            filtered = filtered.filter(s => s.feeStatus === feeStatus);
        }
        if (query) {
            const lowerQuery = query.toLowerCase();
            filtered = filtered.filter(s =>
                s.name.toLowerCase().includes(lowerQuery) ||
                s.rollNumber.toLowerCase().includes(lowerQuery) ||
                s.departmentCode.toLowerCase().includes(lowerQuery)
            );
        }
        setFilteredStudents(filtered);
        setPage(0);
    };

    const handleSearch = (e) => setSearchQuery(e.target.value);
    const handleChangePage = (event, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount || 0);
    };

    const handlePayNow = (student) => {
        navigate('/accountant/payments', { state: { student } });
    };

    if (loading) return <LinearProgress />;

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                Student Fees Management
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    size="small"
                    placeholder="Search Student..."
                    value={searchQuery}
                    onChange={handleSearch}
                    InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }}
                    sx={{ width: 300 }}
                />
                <TextField
                    select
                    size="small"
                    label="Status"
                    value={feeFilter}
                    onChange={(e) => setFeeFilter(e.target.value)}
                    sx={{ width: 150 }}
                >
                    <MenuItem value="ALL">All</MenuItem>
                    <MenuItem value="PAID">Paid</MenuItem>
                    <MenuItem value="PENDING">Pending</MenuItem>
                </TextField>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Roll No</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Dept</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Sem</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Paid</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Due</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Action</TableCell>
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
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            color="primary"
                                            disabled={student.feeStatus === 'PAID'}
                                            onClick={() => handlePayNow(student)}
                                        >
                                            Pay
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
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

export default StudentFees;
