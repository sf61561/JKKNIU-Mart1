import React from 'react';
import { useContext } from 'react';
import AuthContext from '../Context/AuthContext';
import AdminNavbar from '../components/AdminNavbar';
import { Outlet } from 'react-router-dom';
import AdminSideBar from '../components/AdminSideBar';

const AdminLayout = () => {
    const {user} = useContext(AuthContext);
    console.log("Admin User in AdminLayout:", user);
    return (
        <div className='bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)] min-h-screen'>
            <nav className=''><AdminNavbar /></nav>
            <main className="flex">
                <AdminSideBar />
                <section className="flex-1 ml-64 p-8 mt-20">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </section>
            </main>
        </div>
    );
};

export default AdminLayout;