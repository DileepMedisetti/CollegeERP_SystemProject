import React, { useEffect, useState } from 'react';
import {
    Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Typography, Button, Box, Dialog, DialogTitle, DialogContent,
    TextField, DialogActions
} from '@mui/material';
import AdminService from '../../services/adminService';
import AddIcon from '@mui/icons-material/Add';

const DepartmentList = () => {
    const [departments, setDepartments] = useState([]);
    const [open, setOpen] = useState(false);
    const [newDept, setNewDept] = useState({ name: '', code: '' });

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        try {
            const response = await AdminService.getAllDepartments();
            setDepartments(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreate = async () => {
        try {
            await AdminService.createDepartment(newDept);
            setOpen(false);
            loadDepartments();
            setNewDept({ name: '', code: '' });
        } catch (error) {
            console.error(error);
            alert("Failed to create department");
        }
    };

    return (
        <div>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5">Manage Departments</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
                    Add Department
                </Button>
            </Box>

            <TableContainer component={Paper} elevation={2}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Code</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {departments.map((dept) => (
                            <TableRow key={dept.id}>
                                <TableCell>{dept.id}</TableCell>
                                <TableCell>{dept.name}</TableCell>
                                <TableCell>{dept.code}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add New Department</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Department Name"
                        fullWidth
                        value={newDept.name}
                        onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Code"
                        fullWidth
                        value={newDept.code}
                        onChange={(e) => setNewDept({ ...newDept, code: e.target.value })}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleCreate} variant="contained">Create</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default DepartmentList;
