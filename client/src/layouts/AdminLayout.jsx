import React, { useState, useContext } from 'react';
import AuthContext from '../Context/AuthContext';
import AdminNavbar from '../components/AdminNavbar';
import { Outlet, Navigate } from 'react-router-dom';
import AdminSideBar from '../components/AdminSideBar';

const AdminLayout = () => {
    const { user, userType, loading } = useContext(AuthContext);
    const [isCollapsed, setIsCollapsed] = useState(false);

    // Show spinner only on initial load if we don't have cached credentials
    if (loading && !user && !userType) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
            </div>
        );
    }

    // Protect admin panel: only admin users are allowed
    if (!loading && (!user || (userType !== 'admin' && user?.user_type !== 'admin'))) {
        return <Navigate to="/auth/login" replace />;
    }

    return (
        <div className="min-h-screen bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)] w-full max-w-full overflow-x-hidden">
            <header className="w-full">
                <AdminNavbar />
            </header>
            <div className="w-full min-h-screen relative">
                <AdminSideBar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
                <main className={`transition-all duration-300 ${isCollapsed ? 'pl-20' : 'pl-64'} pt-20 w-full min-h-screen min-w-0 overflow-x-hidden`}>
                    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto min-w-0">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
