<<<<<<< HEAD
import React, { useState, useCallback, useMemo } from 'react';
import { AuthContext } from './AuthContext';
import { api } from '../api/client';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const username = localStorage.getItem('username');
        return username ? { username } : null;
    });

    const login = useCallback((unused_token, username) => {
        localStorage.setItem('username', username);
        setUser({ username });
    }, []);

    const logout = useCallback(async () => {
        try {
            await api('/logout', { method: 'POST' });
        } catch (e) { console.error("Logout error", e); }
        localStorage.clear();
        setUser(null);
    }, []);

    const value = useMemo(() => ({
        user, login, logout, isAuthenticated: !!user
    }), [user, login, logout]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
=======
import React, { useState, useCallback, useMemo } from 'react';
import { AuthContext } from './AuthContext';
import { api } from '../api/client';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const username = localStorage.getItem('username');
        return username ? { username } : null;
    });

    const login = useCallback((unused_token, username) => {
        localStorage.setItem('username', username);
        setUser({ username });
    }, []);

    const logout = useCallback(async () => {
        try {
            await api('/logout', { method: 'POST' });
        } catch (e) { console.error("Logout error", e); }
        localStorage.clear();
        setUser(null);
    }, []);

    const value = useMemo(() => ({
        user, login, logout, isAuthenticated: !!user
    }), [user, login, logout]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
>>>>>>> 2492deae4a0212fef257663c7b5a19ec48123699
};