import React, { useContext } from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Divider, Box } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import ClassIcon from '@mui/icons-material/Class';
import SchoolIcon from '@mui/icons-material/School';
import PaymentIcon from '@mui/icons-material/Payment';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { AuthContext } from '../auth/AuthContext';

const drawerWidth = 240;

const Sidebar = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const roles = user?.roles || [];

    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/', roles: ['ROLE_ADMIN', 'ROLE_STUDENT', 'ROLE_ACCOUNTANT', 'ROLE_PRINCIPAL', 'ROLE_HOD'] },
        // Admin
        { text: 'Users', icon: <PeopleIcon />, path: '/admin/users', roles: ['ROLE_ADMIN'] },
        { text: 'Departments', icon: <AccountBalanceIcon />, path: '/admin/departments', roles: ['ROLE_ADMIN', 'ROLE_PRINCIPAL', 'ROLE_HOD'] },
        { text: 'Subjects', icon: <ClassIcon />, path: '/admin/subjects', roles: ['ROLE_ADMIN'] },
        // Faculty & HOD
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/faculty', roles: ['ROLE_FACULTY'] },
        { text: 'Attendance', icon: <PeopleIcon />, path: '/faculty/attendance', roles: ['ROLE_FACULTY', 'ROLE_HOD', 'ROLE_PRINCIPAL'] },
        { text: 'Marks', icon: <AssessmentIcon />, path: '/faculty/marks', roles: ['ROLE_FACULTY', 'ROLE_HOD', 'ROLE_PRINCIPAL'] },
        // Student
        { text: 'My Attendance', icon: <PeopleIcon />, path: '/student/attendance', roles: ['ROLE_STUDENT'] },
        { text: 'My Marks', icon: <AssessmentIcon />, path: '/student/marks', roles: ['ROLE_STUDENT'] },
        { text: 'My Fees', icon: <PaymentIcon />, path: '/student/fees', roles: ['ROLE_STUDENT'] },
        // Accountant
        { text: 'Fee Structure', icon: <PaymentIcon />, path: '/accountant/fees', roles: ['ROLE_ACCOUNTANT'] },
        { text: 'Payments', icon: <PaymentIcon />, path: '/accountant/payments', roles: ['ROLE_ACCOUNTANT'] },
        { text: 'Reports', icon: <AssessmentIcon />, path: '/accountant/reports', roles: ['ROLE_ACCOUNTANT', 'ROLE_PRINCIPAL'] },
    ];

    const filteredItems = menuItems.filter(item => item.roles.some(role => roles.includes(role)));

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <List>
                    {filteredItems.map((item) => (
                        <ListItem
                            button
                            key={item.text}
                            onClick={() => navigate(item.path)}
                            selected={location.pathname === item.path}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItem>
                    ))}
                </List>
                <Divider />
            </Box>
        </Drawer>
    );
};

export default Sidebar;
