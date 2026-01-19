import { createTheme } from '@mui/material/styles';

// Common settings
const typography = {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
};

const components = {
    MuiButton: {
        styleOverrides: {
            root: {
                borderRadius: 8,
                padding: '8px 16px',
            },
            contained: {
                boxShadow: 'none',
                '&:hover': { boxShadow: '0 2px 4px rgba(0,0,0,0.2)' },
            }
        },
    },
    MuiPaper: {
        styleOverrides: {
            root: {
                backgroundImage: 'none',
            },
            elevation1: {
                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
                border: '1px solid #e2e8f0',
            }
        },
    },
    MuiCard: {
        styleOverrides: {
            root: {
                borderRadius: 12,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            }
        }
    }
};

// Role-specific palettes
const palettes = {
    ROLE_STUDENT: {
        primary: { main: '#3b82f6', light: '#60a5fa', dark: '#2563eb' }, // Blue
        secondary: { main: '#64748b' }, // Slate
        background: { default: '#f8fafc', paper: '#ffffff' },
    },
    ROLE_FACULTY: {
        primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' }, // Indigo
        secondary: { main: '#1e293b' }, // Charcoal
        background: { default: '#f8fafc', paper: '#ffffff' },
    },
    ROLE_HOD: {
        primary: { main: '#0f172a', light: '#334155', dark: '#020617' }, // Deep Blue/Slate
        secondary: { main: '#94a3b8' }, // Gray
        background: { default: '#f1f5f9', paper: '#ffffff' },
    },
    ROLE_PRINCIPAL: {
        primary: { main: '#1e40af', light: '#3b82f6', dark: '#1e3a8a' }, // Royal Blue
        secondary: { main: '#d97706' }, // Gold/Amber
        background: { default: '#f8fafc', paper: '#ffffff' },
    },
    ROLE_ACCOUNTANT: {
        primary: { main: '#10b981', light: '#34d399', dark: '#059669' }, // Emerald
        secondary: { main: '#475569' }, // Slate
        background: { default: '#f0fdf4', paper: '#ffffff' },
    },
    ROLE_ADMIN: {
        primary: { main: '#334155', light: '#475569', dark: '#1e293b' }, // Dark Slate
        secondary: { main: '#0ea5e9' }, // Sky Blue
        background: { default: '#f8fafc', paper: '#ffffff' },
    },
    DEFAULT: {
        primary: { main: '#2563eb' },
        secondary: { main: '#64748b' },
        background: { default: '#f8fafc', paper: '#ffffff' },
    }
};

export const getThemeForRole = (role) => {
    const palette = palettes[role] || palettes.DEFAULT;
    return createTheme({
        palette,
        typography,
        components,
        shape: { borderRadius: 12 },
    });
};
