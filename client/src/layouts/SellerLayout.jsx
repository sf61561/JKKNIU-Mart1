import React from 'react';
import SellerNavbar from '../components/SellerNavbar';
import { Outlet } from 'react-router-dom';
import SellerSideBar from '../components/SellerSideBar';

const SellerLayout = () => {
    return (
        <div className='bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)] min-h-screen'>
            <nav className=''><SellerNavbar /></nav>
            <main className="flex">
                <aside><SellerSideBar /></aside>
                <section className="flex-1 ml-64 p-8 mt-20">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </section>
            </main>
        </div>
    );
};

export default SellerLayout;