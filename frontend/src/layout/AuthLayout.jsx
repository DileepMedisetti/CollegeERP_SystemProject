import React from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: '#f8fafc', // Light slate background
                fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif'
            }}
        >
            {/* Header */}
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', bgcolor: 'white', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
                <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center' }}>
                    <SchoolIcon sx={{ color: '#4f46e5', mr: 1.5, fontSize: 32 }} /> {/* Indigo color */}
                    <Typography variant="h6" color="text.primary" fontWeight="700" sx={{ letterSpacing: '-0.025em' }}>
                        College ERP
                    </Typography>
                </Container>
            </Box>

            {/* Main Content Area */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    py: 8,
                    px: 2
                }}
            >
                <Container maxWidth="sm">
                    <Paper
                        elevation={0}
                        sx={{
                            p: 5,
                            borderRadius: 3,
                            bgcolor: 'white',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)', // Soft shadow
                            border: '1px solid #e2e8f0'
                        }}
                    >
                        <Outlet />
                    </Paper>
                    <Typography variant="body2" align="center" color="text.secondary" sx={{ mt: 4 }}>
                        &copy; {new Date().getFullYear()} College ERP System. All rights reserved.
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};

export default AuthLayout;
