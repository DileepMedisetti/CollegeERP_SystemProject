import React, { createContext, useState, useEffect } from 'react';
import AuthService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("AuthContext: Checking current user...");
        try {
            const currentUser = AuthService.getCurrentUser();
            console.log("AuthContext: User found:", currentUser);
            setUser(currentUser);
        } catch (error) {
            console.error("AuthContext: Error getting user", error);
        } finally {
            setLoading(false);
            console.log("AuthContext: Loading set to false");
        }
    }, []);

    const login = async (username, password) => {
        try {
            const data = await AuthService.login(username, password);
            setUser(data);
            return data;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        AuthService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
