import React, { useState, useContext } from 'react';
import AuthContext from '../Context/AuthContext';
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaTwitter, FaUser, FaEye, FaEyeSlash, FaUserCircle, FaStore, FaUserShield } from 'react-icons/fa';
import { Navigate, useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [userType, setUserType] = useState('customer'); // customer, seller, admin
    const navigate = useNavigate();
    const { user, userType: loggedInRole, loading } = useContext(AuthContext);

    // If already logged in as admin or seller, automatically redirect to portal
    if (!loading) {
        if (loggedInRole === 'admin' || user?.user_type === 'admin') {
            return <Navigate to="/admin/dashboard" replace />;
        }
        if (loggedInRole === 'seller' || user?.user_type === 'seller') {
            return <Navigate to="/seller/dashboard" replace />;
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if(userType==='admin'){
            navigate('/admin')
        }
    }
    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Animated Card */}
                <div className="bg-white/15 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 transform hover:scale-[1.02] transition-all duration-500 animate-fade-in">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-block p-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-4 animate-bounce-slow">
                            <FaUser className="text-white text-3xl" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                            Welcome Back
                        </h2>
                        <p className="text-white/70">Sign in to continue shopping</p>
                    </div>

                    {/* User Type Selection */}
                    <div className="mb-6">
                        <label className="block text-white font-semibold mb-3 text-sm">Login As</label>
                        <div className="grid grid-cols-3 gap-3">
                            <button
                                type="button"
                                onClick={() => setUserType('customer')}
                                className={`flex flex-col items-center justify-center py-4 px-3 rounded-lg border-2 transition-all duration-300 ${
                                    userType === 'customer'
                                        ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/50'
                                        : 'bg-white/10 border-white/30 hover:bg-white/20 hover:border-white/50'
                                }`}
                            >
                                <FaUserCircle className={`text-2xl mb-2 ${userType === 'customer' ? 'text-white' : 'text-white/70'}`} />
                                <span className={`text-xs font-semibold ${userType === 'customer' ? 'text-white' : 'text-white/70'}`}>
                                    Customer
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setUserType('seller')}
                                className={`flex flex-col items-center justify-center py-4 px-3 rounded-lg border-2 transition-all duration-300 ${
                                    userType === 'seller'
                                        ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/50'
                                        : 'bg-white/10 border-white/30 hover:bg-white/20 hover:border-white/50'
                                }`}
                            >
                                <FaStore className={`text-2xl mb-2 ${userType === 'seller' ? 'text-white' : 'text-white/70'}`} />
                                <span className={`text-xs font-semibold ${userType === 'seller' ? 'text-white' : 'text-white/70'}`}>
                                    Seller
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setUserType('admin')}
                                className={`flex flex-col items-center justify-center py-4 px-3 rounded-lg border-2 transition-all duration-300 ${
                                    userType === 'admin'
                                        ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/50'
                                        : 'bg-white/10 border-white/30 hover:bg-white/20 hover:border-white/50'
                                }`}
                            >
                                <FaUserShield className={`text-2xl mb-2 ${userType === 'admin' ? 'text-white' : 'text-white/70'}`} />
                                <span className={`text-xs font-semibold ${userType === 'admin' ? 'text-white' : 'text-white/70'}`}>
                                    Admin
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Login Form */}
                    <form action={`http://localhost:3000/${userType}/login`} method="POST" encType="multipart/form-data" className="space-y-5">
                        {/* Email Input */}
                        <div className="relative group">
                            <label className="block text-white font-semibold mb-2 text-sm">Email Address</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                    placeholder="Enter your email" 
                                    name='email'
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <label className="block text-white font-semibold mb-2 text-sm">Password</label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-12 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                    placeholder="Enter your password" 
                                    name='password'
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors duration-300 focus:outline-none"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* Hidden field for userType */}
                        <input type="hidden" name="userType" value={userType} />

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="w-4 h-4 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400" 
                                />
                                <span className="text-white/80 text-sm">Remember me</span>
                            </label>
                            <a href="#" className="text-blue-300 hover:text-blue-200 text-sm font-medium transition-colors duration-300">
                                Forgot password?
                            </a>
                        </div>

                        {/* Login Button */}
                        <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mt-6"
                            onSubmit={handleSubmit}
                        >
                            Sign In
                        </button>
                    </form>


                    {/* Sign Up Link */}
                    <div className="text-center mt-6">
                        <p className="text-white/70">
                            Don't have an account?{' '}
                            <a href="/auth/signup" className="text-blue-300 hover:text-blue-200 font-semibold transition-colors duration-300">
                                Sign up now
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            {/* Custom CSS for animations */}
            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes bounce-slow {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }
                
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                
                .animate-bounce-slow {
                    animation: bounce-slow 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default LoginPage;