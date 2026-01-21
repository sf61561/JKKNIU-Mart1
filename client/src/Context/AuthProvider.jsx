import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import AuthContext from './AuthContext';
import { Navigate } from 'react-router-dom';

const AuthProvider = ({ children }) => {
    const [user,setUser]=useState(null);
    const [userType,setUserType]=useState(null);
    const [loading,setLoading]=useState(true);
    useEffect(() => {
        fetch('http://localhost:3000/user', {
            method: 'GET',
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data => {
            setUser(data);
            setUserType(data.user_type);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, [])
    function logout() {
        fetch('http://localhost:3000/logout', {
            method: 'GET',
            credentials: 'include'
        })
        .then(() => {
            setUser(null);
            Navigate('/')
        })
        window.location.assign("/auth/login");
    }
    console.log("User in AuthProvider:", user);
    return (
        <AuthContext.Provider value={{user, userType, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;