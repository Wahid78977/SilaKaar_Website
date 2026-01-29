'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type UserRole = 'customer' | 'tailor';
type ViewMode = 'customer' | 'tailor';

interface User {
    email: string;
    role: UserRole;
    name: string;
}

interface AuthContextType {
    user: User | null;
    viewMode: ViewMode;
    login: (email: string, role: UserRole, name: string) => void;
    logout: () => void;
    toggleViewMode: () => void;
    setViewMode: (mode: ViewMode) => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [viewMode, setViewModeState] = useState<ViewMode>('customer');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load state from localStorage on mount
        const storedUser = localStorage.getItem('silakaar_user');
        const storedMode = localStorage.getItem('silakaar_mode');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        if (storedMode && (storedMode === 'customer' || storedMode === 'tailor')) {
            setViewModeState(storedMode as ViewMode);
        }
        setIsLoading(false);
    }, []);

    const setViewMode = (mode: ViewMode) => {
        setViewModeState(mode);
        localStorage.setItem('silakaar_mode', mode);
    };

    const login = (email: string, role: UserRole, name: string) => {
        const newUser = { email, role, name };
        setUser(newUser);
        localStorage.setItem('silakaar_user', JSON.stringify(newUser));

        // Auto-switch view mode based on role
        if (role === 'tailor') {
            setViewMode('tailor');
        } else {
            setViewMode('customer');
        }
    };

    const logout = () => {
        setUser(null);
        setViewMode('customer'); // Reset to customer mode on logout
        localStorage.removeItem('silakaar_user');
        localStorage.setItem('silakaar_mode', 'customer');
    };

    const toggleViewMode = () => {
        const newMode = viewMode === 'customer' ? 'tailor' : 'customer';
        setViewMode(newMode);
    };

    return (
        <AuthContext.Provider value={{ user, viewMode, login, logout, toggleViewMode, setViewMode, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
