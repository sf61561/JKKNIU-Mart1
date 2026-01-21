import React from 'react';
import { useContext } from 'react';
import AuthContext from '../Context/AuthContext';
import { NavLink } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';

const AdminNavbar = () => {
    const {user,logout} = useContext(AuthContext);
    return (
        <div className='fixed w-full top-0 right-0 left-0 z-50'>
            <div className='w-full top-0 right-0 left-0 h-20 flex items-center justify-between px-10 bg-white/5 backdrop-blur-md border-b border-white/10 shadow-lg'>
                {/* Logo with hover effect */}
                <div className="transform hover:scale-105 transition-transform duration-300 cursor-pointer">
                    <img 
                        src="https://i.ibb.co.com/21wfxvqB/Logo-maker-project-removebg-preview1.png" 
                        className='w-45 drop-shadow-lg'
                        alt="Logo"
                    />
                </div>
                {/* Action buttons with professional styling */}
                <div className='flex gap-4 items-center'>
                    {!user &&
                    (<><NavLink to="/auth/login"><button className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                        <FaUser className="mr-2" />
                        Login
                    </button></NavLink>
                    <NavLink to="/auth/signup"><button className="btn bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 hover:border-white/80 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 backdrop-blur-sm">
                        Signup
                    </button></NavLink></>)
                    }
                    {
                        user && (<><div className='font-bold text-xl text-white'>{user.username}</div>
                    <button onClick={logout} className="btn bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 hover:border-white/80 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 backdrop-blur-sm">
                        logout
                    </button>
                    </>)
                    }
                </div>
            </div>
        </div>
    );
};

export default AdminNavbar;