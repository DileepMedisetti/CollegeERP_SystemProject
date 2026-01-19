import React, { useContext, useMemo } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, AuthContext } from './auth/AuthContext';
import AppRoutes from './routes/AppRoutes';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { getThemeForRole } from './theme/theme';
import ErrorBoundary from './components/common/ErrorBoundary';

const AppContent = () => {
  const { user } = useContext(AuthContext);

  const theme = useMemo(() => {
    let role = 'DEFAULT';
    if (user && user.roles && user.roles.length > 0) {
      role = user.roles[0];
    }
    return getThemeForRole(role);
  }, [user]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
