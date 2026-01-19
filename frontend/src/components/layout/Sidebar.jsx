import React, { useContext } from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box, useTheme, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../auth/AuthContext';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import PaymentIcon from '@mui/icons-material/Payment';
import DateRangeIcon from '@mui/icons-material/DateRange';
import ClassIcon from '@mui/icons-material/Class';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import HistoryIcon from '@mui/icons-material/History';
import BusinessIcon from '@mui/icons-material/Business';

const drawerWidth = 260;

const Sidebar = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const role = user?.roles[0];

    const menuItems = {
        'ROLE_STUDENT': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/student/dashboard' },
            { text: 'Attendance', icon: <CheckCircleIcon />, path: '/student/attendance' },
            { text: 'Timetable', icon: <DateRangeIcon />, path: '/student/timetable' },
            { text: 'Results', icon: <SchoolIcon />, path: '/student/results' },
            { text: 'My Fees', icon: <PaymentIcon />, path: '/student/fees' },
        ],
        'ROLE_ACCOUNTANT': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/accountant/dashboard' },
            { text: 'Student Fees', icon: <PaymentIcon />, path: '/accountant/fees' },
            { text: 'Record Payment', icon: <AttachMoneyIcon />, path: '/accountant/payments' },
            { text: 'Payment History', icon: <HistoryIcon />, path: '/accountant/reports' },
        ],
        'ROLE_FACULTY': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/faculty/dashboard' },
            { text: 'My Subjects', icon: <ClassIcon />, path: '/faculty/subjects' },
            { text: 'Attendance', icon: <CheckCircleIcon />, path: '/faculty/attendance' },
            { text: 'Marks Entry', icon: <SchoolIcon />, path: '/faculty/marks' },
            { text: 'Timetable', icon: <DateRangeIcon />, path: '/faculty/timetable' },
        ],
        'ROLE_HOD': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/hod/dashboard' },
            { text: 'Faculty Approvals', icon: <CheckCircleIcon />, path: '/hod/faculty-approvals' },
            { text: 'Subjects', icon: <ClassIcon />, path: '/hod/subjects' },
            { text: 'Timetable', icon: <DateRangeIcon />, path: '/hod/timetable' },
            { text: 'Student Fees', icon: <PaymentIcon />, path: '/hod/student-fees' },
            { text: 'Student Results', icon: <SchoolIcon />, path: '/hod/student-results' },
        ],
        'ROLE_PRINCIPAL': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/principal/dashboard' },
            { text: 'Academic Overview', icon: <SchoolIcon />, path: '/principal/academic' },
            { text: 'Fee Monitoring', icon: <PaymentIcon />, path: '/principal/fees' },
            { text: 'All Students', icon: <PersonIcon />, path: '/principal/students' },
            { text: 'Timetables', icon: <DateRangeIcon />, path: '/principal/timetables' },
        ],
        'ROLE_ADMIN': [
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
            { text: 'User Management', icon: <PersonIcon />, path: '/admin/users' },
            { text: 'Department Management', icon: <BusinessIcon />, path: '/admin/departments' },
            { text: 'Subject Management', icon: <ClassIcon />, path: '/admin/subjects' },
        ]
    };

    const currentMenu = menuItems[role] || [];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    bgcolor: theme.palette.secondary.main,
                    color: 'white',
                    borderRight: 'none'
                },
            }}
        >
            <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
                <Typography variant="subtitle1" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', letterSpacing: 1 }}>
                    NAVIGATION
                </Typography>
            </Toolbar>
            <Box sx={{ overflow: 'auto', mt: 1, px: 2 }}>
                <List>
                    {currentMenu.map((item) => {
                        const isSelected = location.pathname === item.path;
                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                                <ListItemButton
                                    onClick={() => navigate(item.path)}
                                    selected={isSelected}
                                    sx={{
                                        borderRadius: 2,
                                        '&.Mui-selected': {
                                            bgcolor: theme.palette.primary.main,
                                            color: 'white',
                                            '&:hover': { bgcolor: theme.palette.primary.dark },
                                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                                        },
                                        '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                                    }}
                                >
                                    <ListItemIcon sx={{ color: isSelected ? 'white' : 'rgba(255,255,255,0.7)', minWidth: 40 }}>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.text}
                                        primaryTypographyProps={{
                                            fontWeight: isSelected ? 600 : 400,
                                            fontSize: '0.95rem'
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
