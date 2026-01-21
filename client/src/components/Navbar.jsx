import React, { useState } from 'react';
import { useContext } from 'react';
import { FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa';
import { Navigate, NavLink, useNavigate } from 'react-router-dom';
import AuthContext from '../Context/AuthContext';
import Cart from '../features/Cart';
import { useEffect } from 'react';

const Navbar = () => {
    const [searchFocused, setSearchFocused] = useState(false);
    const {user,logout} = useContext(AuthContext);
    const [cart, setCart] = useState([]);
    console.log(user);
    const navigate = useNavigate()
    function reloadPage() {
        window.location.assign("/");
    }
    const handleSearch = (e) => {
        e.preventDefault();
        const searchword=e.target.search.value;
        navigate(`/search/${searchword}`);
    }
     useEffect(() => {
        if (!user?.username) return;
        fetch(`http://localhost:3000/${user.username}/cart`, {
            credentials: 'include'
        })
        .then(response => response.json())
        .then(data => {
            // Handle the cart data
            setCart(data);
        })
        .catch(error => {
            console.error('Error fetching cart data:', error);
        });
    }, [user]);
    return (
        <div className='h-20 flex items-center justify-between px-10 bg-white/5 backdrop-blur-md border-b border-white/10 shadow-lg'>
            {/* Logo with hover effect */}
            <div className="transform hover:scale-105 transition-transform duration-300 cursor-pointer" onClick={reloadPage}>
                <img 
                    src="https://i.ibb.co.com/21wfxvqB/Logo-maker-project-removebg-preview1.png" 
                    className='w-45 drop-shadow-lg'
                    alt="Logo"
                />
            </div>

            {/* Search bar with enhanced design */}
            <form className="join relative" onSubmit={handleSearch}>
                <div className={`relative transition-all duration-300 ${searchFocused ? 'scale-105' : ''}`}>
                    <input 
                        className="input join-item bg-white/90 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/50 text-gray-800 placeholder:text-gray-500 transition-all duration-300 pr-10" 
                        placeholder="Search products..." 
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        name='search'
                    />
                    <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                <button type='submit' className="btn join-item bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold">
                    Search
                </button>
            </form>

            {/* Action buttons with professional styling */}
            <div className='flex gap-4 items-center'>
                {/* Cart button */}
                <NavLink to={`/${user?.username}/cart`}><button className="btn btn-circle bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 shadow-md hover:shadow-lg transform hover:scale-110 transition-all duration-300 relative group">
                <FaShoppingCart className="text-xl group-hover:rotate-12 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                    {cart.length}
                </span>
            </button></NavLink>
                {/* Login button */}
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
                    user && (<><NavLink to="/profile"><button className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    <FaUser className="mr-2" />
                    Profile
                </button></NavLink>
                <button onClick={logout} className="btn bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 hover:border-white/80 shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 backdrop-blur-sm">
                    logout
                </button>
                </>)
                }
                <NavLink to="/auth/becomeaseller"><button className="btn bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white border-none shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    Become a seller
                </button></NavLink>
            </div>
        </div>
    );
};

export default Navbar;