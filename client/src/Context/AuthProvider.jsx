import React, { useState, useEffect } from 'react';
import AuthContext from './AuthContext';

const AuthProvider = ({ children }) => {
    // Read from localStorage on startup so admin/user role is instantly available
    const [user, setUser] = useState(() => {
        try {
            const cached = localStorage.getItem('jkkniu_user');
            return cached ? JSON.parse(cached) : null;
        } catch {
            return null;
        }
    });

    const [userType, setUserType] = useState(() => {
        return localStorage.getItem('jkkniu_user_role') || null;
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/user', {
            method: 'GET',
            credentials: 'include'
        })
        .then(res => {
            if (!res.ok) throw new Error('Not authenticated');
            return res.json();
        })
        .then(data => {
            if (data && data.user_type) {
                setUser(data);
                setUserType(data.user_type);
                try {
                    localStorage.setItem('jkkniu_user', JSON.stringify(data));
                    localStorage.setItem('jkkniu_user_role', data.user_type);
                } catch (e) {
                    console.error('Storage error:', e);
                }
            } else {
                setUser(null);
                setUserType(null);
                localStorage.removeItem('jkkniu_user');
                localStorage.removeItem('jkkniu_user_role');
            }
        })
        .catch(() => {
            setUser(null);
            setUserType(null);
            localStorage.removeItem('jkkniu_user');
            localStorage.removeItem('jkkniu_user_role');
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    function logout() {
        try {
            localStorage.removeItem('jkkniu_user');
            localStorage.removeItem('jkkniu_user_role');
        } catch (e) {
            console.error(e);
        }
        setUser(null);
        setUserType(null);

        fetch('http://localhost:3000/logout', {
            method: 'GET',
            credentials: 'include'
        }).finally(() => {
            window.location.assign("/auth/login");
        });
    }

    return (
        <AuthContext.Provider value={{ user, userType, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
