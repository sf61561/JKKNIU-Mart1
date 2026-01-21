import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt, FaImage, FaUserPlus, FaEye, FaEyeSlash, FaGoogle, FaFacebookF, FaTwitter } from 'react-icons/fa';

const SignUpPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        username: '',
        email: '',
        password: '',
        mobile: '',
        address: '',
        profilePicture: null
    });
    const [showPassword, setShowPassword] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                profilePicture: file
            }));
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
                console.log(previewImage)
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form data:', formData);
        // Handle form submission
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-4xl">
                {/* Animated Card */}
                <div className="bg-white/15 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 transform hover:scale-[1.01] transition-all duration-500 animate-fade-in">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-block p-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-4 animate-bounce-slow">
                            <FaUserPlus className="text-white text-3xl" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                            Create Account
                        </h2>
                        <p className="text-white/70">Join us and start shopping today</p>
                    </div>

                    {/* Sign Up Form */}
                    <form className="space-y-5" action="http://localhost:3000/upload" method="POST" encType="multipart/form-data">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Full Name */}
                            <div className="relative group">
                                <label className="block text-white font-semibold mb-2 text-sm">Full Name</label>
                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                    <input 
                                        type="text" 
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                        placeholder="Enter your full name" 
                                        required
                                    />
                                </div>
                            </div>

                            {/* Username */}
                            <div className="relative group">
                                <label className="block text-white font-semibold mb-2 text-sm">Username</label>
                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                    <input 
                                        type="text" 
                                        name="username"
                                        value={formData.username}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                        placeholder="Choose a username" 
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="relative group">
                                <label className="block text-white font-semibold mb-2 text-sm">Email Address</label>
                                <div className="relative">
                                    <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                        placeholder="Enter your email" 
                                        required
                                    />
                                </div>
                            </div>

                            {/* Mobile Number */}
                            <div className="relative group">
                                <label className="block text-white font-semibold mb-2 text-sm">Mobile Number</label>
                                <div className="relative">
                                    <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                    <input 
                                        type="tel" 
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                        placeholder="+880 1234-567890" 
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="relative group">
                            <label className="block text-white font-semibold mb-2 text-sm">Password</label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-12 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm" 
                                    placeholder="Create a strong password" 
                                    required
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

                        {/* Address */}
                        <div className="relative group">
                            <label className="block text-white font-semibold mb-2 text-sm">Address</label>
                            <div className="relative">
                                <FaMapMarkerAlt className="absolute left-4 top-4 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300" />
                                <textarea 
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    rows="3"
                                    className="w-full pl-12 pr-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm resize-none" 
                                    placeholder="Enter your address" 
                                    required
                                />
                            </div>
                        </div>

                        {/* Profile Picture Upload */}
                        <div className="relative group">
                            <label className="block text-white font-semibold mb-2 text-sm">Profile Picture</label>
                            <div className="flex items-center gap-4">
                                {/* Preview */}
                                <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center overflow-hidden">
                                    {previewImage ? (
                                        <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <FaUser className="text-white/50 text-2xl" />
                                    )}
                                </div>
                                {/* File Input */}
                                <div className="flex-1">
                                    <label className="cursor-pointer">
                                        <div className="flex items-center gap-3 bg-white/10 border-2 border-white/30 hover:border-white/50 rounded-lg px-4 py-3 transition-all duration-300 backdrop-blur-sm">
                                            <FaImage className="text-white/50" />
                                            <span className="text-white/80 text-sm">
                                                {formData.profilePicture ? formData.profilePicture.name : 'Choose profile picture'}
                                            </span>
                                        </div>
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="hidden"
                                            name="profilePicture"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Terms & Conditions */}
                        <div className="flex items-start gap-2">
                            <input 
                                type="checkbox" 
                                id="terms"
                                className="w-4 h-4 mt-1 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400" 
                                required
                            />
                            <label htmlFor="terms" className="text-white/80 text-sm">
                                I agree to the{' '}
                                <a href="#" className="text-blue-300 hover:text-blue-200 font-medium transition-colors duration-300">
                                    Terms & Conditions
                                </a>
                                {' '}and{' '}
                                <a href="#" className="text-blue-300 hover:text-blue-200 font-medium transition-colors duration-300">
                                    Privacy Policy
                                </a>
                            </label>
                        </div>

                        {/* Sign Up Button */}
                        <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mt-6"
                        >
                            Create Account
                        </button>
                    </form>

                    

                    {/* Login Link */}
                    <div className="text-center mt-6">
                        <p className="text-white/70">
                            Already have an account?{' '}
                            <a href="#" className="text-blue-300 hover:text-blue-200 font-semibold transition-colors duration-300">
                                Sign in now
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

export default SignUpPage;