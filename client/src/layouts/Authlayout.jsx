import React from 'react';
import { Outlet } from 'react-router-dom';
import AuthNavbar from '../components/AuthNavbar';

const Authlayout = () => {
    return (
        <div className='bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)] min-h-screen'>
            <nav><AuthNavbar /></nav>
            <main><Outlet /></main>
        </div>
    );
};

export default Authlayout;