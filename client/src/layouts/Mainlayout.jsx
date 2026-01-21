import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Mainlayout = () => {
    return (
        <div className='bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)] min-h-screen'>
            <nav><Navbar /></nav>
            <main><Outlet /></main>
            <footer><Footer /></footer>
        </div>
    );
};

export default Mainlayout;