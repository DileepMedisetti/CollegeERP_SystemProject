import React from 'react';
import { Box, Toolbar, CssBaseline } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <Navbar />
            <Sidebar />
            <Box component="main" sx={{ flexGrow: 1, p: 3, bgcolor: (theme) => theme.palette.background.default, minHeight: '100vh' }}>
                <Toolbar /> {/* Spacer for fixed Navbar */}
                <Outlet />
            </Box>
        </Box>
    );
};

export default DashboardLayout;
