import React from 'react';
import { NavLink } from 'react-router-dom';

const AuthNavbar = () => {
    return (
        <NavLink to="/">
            <div className='h-20 flex items-center justify-between px-10 bg-white/5 backdrop-blur-md shadow-lg'>
                <div className="transform hover:scale-105 transition-transform duration-300 cursor-pointer">
                    <img 
                        src="https://i.ibb.co.com/21wfxvqB/Logo-maker-project-removebg-preview1.png" 
                        className='w-45 drop-shadow-lg'
                        alt="Logo"
                    />
                </div>
            </div>
        </NavLink>
    );
};

export default AuthNavbar;