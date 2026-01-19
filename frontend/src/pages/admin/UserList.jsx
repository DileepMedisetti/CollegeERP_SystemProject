import React, { useEffect, useState } from 'react';
import {
    Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Typography, Button, Box, Dialog, DialogTitle, DialogContent,
    TextField, DialogActions, FormControl, InputLabel, Select, MenuItem, Chip
} from '@mui/material';
import AdminService from '../../services/adminService';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [open, setOpen] = useState(false);
    const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'STUDENT' });

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const response = await AdminService.getAllUsers();
            setUsers(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreate = async () => {
        try {
            await AdminService.createUser({
                ...newUser,
                role: [newUser.role] // Backend expects Set<String>
            });
            setOpen(false);
            loadUsers();
            setNewUser({ username: '', email: '', password: '', role: 'STUDENT' });
        } catch (error) {
            console.error(error);
            alert("Failed to create user");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            try {
                await AdminService.deleteUser(id);
                loadUsers();
            } catch (error) {
                console.error(error);
                alert("Failed to delete user: " + (error.response?.data?.message || error.message));
            }
        }
    };

    const handleToggleStatus = async (id, enabled) => {
        try {
            await AdminService.updateUserStatus(id, enabled);
            loadUsers();
        } catch (error) {
            console.error(error);
            alert("Failed to update status: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5">Manage Users</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
                    Add User
                </Button>
            </Box>

            <TableContainer component={Paper} elevation={2}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                            <TableCell>ID</TableCell>
                            <TableCell>Username</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Roles</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.filter(u => !u.roles.some(r => r.name === 'ADMIN')).map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    {user.roles.map(role => (
                                        <Chip key={role.id} label={role.name} size="small" sx={{ mr: 0.5 }} />
                                    ))}
                                </TableCell>
                                <TableCell>
                                    <span style={{
                                        color: user.enabled ? 'green' : 'red',
                                        fontWeight: 'bold',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        backgroundColor: user.enabled ? '#e8f5e9' : '#ffebee'
                                    }}>
                                        {user.enabled ? 'Active' : 'Disabled'}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <Button
                                        color={user.enabled ? "warning" : "success"}
                                        size="small"
                                        sx={{ mr: 1 }}
                                        onClick={() => handleToggleStatus(user.id, !user.enabled)}
                                    >
                                        {user.enabled ? 'Disable' : 'Enable'}
                                    </Button>
                                    <Button
                                        color="error"
                                        size="small"
                                        onClick={() => handleDelete(user.id)}
                                        disabled={user.roles.some(r => ['PRINCIPAL', 'ACCOUNTANT', 'HOD'].includes(r.name))}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Create Dialog */}
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add New User</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Username"
                        fullWidth
                        value={newUser.username}
                        onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Email"
                        type="email"
                        fullWidth
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Password"
                        type="password"
                        fullWidth
                        value={newUser.password}
                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Role</InputLabel>
                        <Select
                            value={newUser.role}
                            label="Role"
                            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                        >
                            <MenuItem value="STUDENT">Student</MenuItem>
                            <MenuItem value="FACULTY">Faculty</MenuItem>
                            <MenuItem value="ADMIN">Admin</MenuItem>
                            <MenuItem value="ACCOUNTANT">Accountant</MenuItem>
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleCreate} variant="contained">Create</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default UserList;
