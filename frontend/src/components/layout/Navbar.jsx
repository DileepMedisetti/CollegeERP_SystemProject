import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../auth/AuthContext';
import SchoolIcon from '@mui/icons-material/School';

const Navbar = () => {
    const { logout, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const theme = useTheme();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: 'white', color: 'black', boxShadow: '0px 1px 4px rgba(0,0,0,0.05)' }}>
            <Toolbar>
                <SchoolIcon sx={{ color: theme.palette.primary.main, mr: 2, fontSize: 32 }} />
                <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: theme.palette.secondary.dark, letterSpacing: -0.5 }}>
                    College ERP System
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ textAlign: 'right', display: { xs: 'none', md: 'block' } }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                            {user?.username}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {user?.roles?.[0]?.replace('ROLE_', '')}
                        </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 40, height: 40, fontSize: '1rem' }}>
                        {user?.username?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Button
                        color="error"
                        variant="outlined"
                        size="small"
                        onClick={handleLogout}
                        sx={{ ml: 1, borderRadius: 20, px: 2 }}
                    >
                        Logout
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
