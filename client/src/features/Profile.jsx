import React, { useContext, useState } from 'react';
import AuthContext from '../Context/AuthContext';
import { 
    FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, 
    FaEdit, FaSave, FaTimes, FaShoppingBag, 
    FaHeart, FaSignOutAlt, FaCog, FaCamera 
} from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState({
        name: user?.full_name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });
    console.log(user);
    const handleSave = () => {
        // TODO: Implement save functionality
        console.log('Saving user data:', editedUser);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedUser({
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || '',
            address: user?.address || ''
        });
        setIsEditing(false);
    };

    const handleChange = (e) => {
        setEditedUser({
            ...editedUser,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className='min-h-screen px-8 py-12 max-w-7xl mx-auto'>
            {/* Header Section */}
            <div className='mb-10 text-center md:text-left'>
                <div className='flex items-center justify-center md:justify-start gap-4 mb-3'>
                    <div className='w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300'>
                        <FaUser className='text-white text-xl' />
                    </div>
                    <h2 className='text-white font-bold text-4xl md:text-5xl bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent'>
                        My Profile
                    </h2>
                </div>
                <p className='text-white/70 text-lg font-light max-w-2xl mx-auto md:mx-0'>
                    Manage your account information and preferences
                </p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                {/* Profile Card */}
                <div className='lg:col-span-1'>
                    <div className='bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-8 flex flex-col items-center space-y-6'>
                        {/* Profile Picture */}
                        <div className='relative group'>
                            <div className='w-32 h-32 rounded-full shadow-2xl'>
                                <img src={`http://localhost:3000/uploads/${user?.profile_picture}`} alt="Profile" className="w-full h-full rounded-full object-cover" />
                            </div>
                            <button className='absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer'>
                                <FaCamera />
                            </button>
                        </div>

                        {/* User Name */}
                        <div className='text-center'>
                            <h3 className='text-white font-bold text-2xl mb-1'>
                                {user?.username || 'User Name'}
                            </h3>
                            <p className='text-white/60 text-sm'>
                                {user?.email || 'user@example.com'}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className='w-full space-y-3 pt-4'>
                            <button 
                                onClick={() => setIsEditing(!isEditing)}
                                className='w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105'
                            >
                                <FaEdit />
                                <span>Edit Profile</span>
                            </button>
                <button 
                                    onClick={logout}
                                    className='w-full bg-red-500/20 hover:bg-red-500/30 border-2 border-red-500/40 text-red-200 hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm hover:border-red-500/60'
                                >
                                    <FaSignOutAlt />
                                    <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Profile Information */}
                <div className='lg:col-span-2 space-y-6'>
                    {/* Personal Information Card */}
                    <div className='bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-8'>
                        <div className='flex items-center justify-between mb-6'>
                            <h3 className='text-white font-bold text-2xl flex items-center gap-3'>
                                <div className='w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg'>
                                    <FaUser className='text-white' />
                                </div>
                                Personal Information
                            </h3>
                            {!isEditing && (
                                <button 
                                    onClick={() => setIsEditing(true)}
                                    className='text-blue-300 hover:text-blue-100 transition-colors duration-300 flex items-center gap-2 font-semibold'
                                >
                                    <FaEdit />
                                    Edit
                                </button>
                            )}
                        </div>

                        <div className='space-y-4'>
                            {/* Name Field */}
                            <div>
                                <label className='text-white/70 text-sm font-semibold mb-2 flex items-center gap-2'>
                                    <FaUser className='text-blue-300' />
                                    Full Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type='text'
                                        name='name'
                                        value={user.full_name}
                                        onChange={handleChange}
                                        className='w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/50 text-white placeholder:text-white/50 rounded-xl px-4 py-3 transition-all duration-300'
                                    />
                                ) : (
                                    <p className='text-white text-lg font-medium bg-white/5 rounded-xl px-4 py-3'>
                                        {user?.full_name || 'Not provided'}
                                    </p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label className='text-white/70 text-sm font-semibold mb-2 flex items-center gap-2'>
                                    <FaEnvelope className='text-blue-300' />
                                    Email Address
                                </label>
                                {isEditing ? (
                                    <input
                                        type='email'
                                        name='email'
                                        value={editedUser.email}
                                        onChange={handleChange}
                                        className='w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/50 text-white placeholder:text-white/50 rounded-xl px-4 py-3 transition-all duration-300'
                                    />
                                ) : (
                                    <p className='text-white text-lg font-medium bg-white/5 rounded-xl px-4 py-3'>
                                        {user?.email || 'Not provided'}
                                    </p>
                                )}
                            </div>

                            {/* Phone Field */}
                            <div>
                                <label className='text-white/70 text-sm font-semibold mb-2 flex items-center gap-2'>
                                    <FaPhone className='text-blue-300' />
                                    Phone Number
                                </label>
                                {isEditing ? (
                                    <input
                                        type='tel'
                                        name='phone'
                                        value={editedUser.phone}
                                        onChange={handleChange}
                                        className='w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/50 text-white placeholder:text-white/50 rounded-xl px-4 py-3 transition-all duration-300'
                                        placeholder='Enter phone number'
                                    />
                                ) : (
                                    <p className='text-white text-lg font-medium bg-white/5 rounded-xl px-4 py-3'>
                                        {user?.phone_number || 'Not provided'}
                                    </p>
                                )}
                            </div>

                            {/* Address Field */}
                            <div>
                                <label className='text-white/70 text-sm font-semibold mb-2 flex items-center gap-2'>
                                    <FaMapMarkerAlt className='text-blue-300' />
                                    Address
                                </label>
                                {isEditing ? (
                                    <textarea
                                        name='address'
                                        value={editedUser.address}
                                        onChange={handleChange}
                                        rows='3'
                                        className='w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300/50 text-white placeholder:text-white/50 rounded-xl px-4 py-3 transition-all duration-300 resize-none'
                                        placeholder='Enter your address'
                                    />
                                ) : (
                                    <p className='text-white text-lg font-medium bg-white/5 rounded-xl px-4 py-3'>
                                        {user?.address || 'Not provided'}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Edit Actions */}
                        {isEditing && (
                            <div className='flex gap-3 mt-6'>
                                <button 
                                    onClick={handleSave}
                                    className='flex-1 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105'
                                >
                                    <FaSave />
                                    <span>Save Changes</span>
                                </button>
                                <button 
                                    onClick={handleCancel}
                                    className='flex-1 bg-red-500/20 hover:bg-red-500/30 border-2 border-red-500/40 text-red-200 hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm hover:border-red-500/60'
                                >
                                    <FaTimes />
                                    <span>Cancel</span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Quick Stats Cards */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {/* Orders Card */}
                        <Link to={`/${user?.username}/trackorder`}><div className='bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group'>
                            <div className='flex items-center gap-4'>
                                <div className='w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300'>
                                    <FaShoppingBag className='text-white text-2xl' />
                                </div>
                                <div>
                                    <p className='text-white/70 text-sm font-medium'>Total Orders</p>
                                    <p className='text-white text-3xl font-bold'>0</p>
                                </div>
                            </div>
                        </div></Link>

                        {/* Wishlist Card */}
                        {/* <div className='bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group'>
                            <div className='flex items-center gap-4'>
                                <div className='w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300'>
                                    <FaHeart className='text-white text-2xl' />
                                </div>
                                <div>
                                    <p className='text-white/70 text-sm font-medium'>Wishlist</p>
                                    <p className='text-white text-3xl font-bold'>0</p>
                                </div>
                            </div>
                        </div> */}

                        {/* Cart Card */}
                        <div className='bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer group'>
                            <div className='flex items-center gap-4'>
                                <div className='w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300'>
                                    <FaShoppingBag className='text-white text-2xl' />
                                </div>
                                <div>
                                    <p className='text-white/70 text-sm font-medium'>Cart Items</p>
                                    <p className='text-white text-3xl font-bold'>0</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;