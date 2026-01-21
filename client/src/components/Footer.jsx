import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCreditCard, FaShippingFast, FaLock, FaUndo } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className='bg-white/5 backdrop-blur-lg border-t border-white/20 text-white mt-20'>
            {/* Features Section */}
            <div className='max-w-7xl mx-auto px-8 py-8 border-b border-white/10'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                    <div className='flex items-center gap-4 bg-white/5 p-4 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300'>
                        <div className='w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-2xl'>
                            <FaLock />
                        </div>
                        <div>
                            <h4 className='font-bold text-sm'>Secure Payment</h4>
                            <p className='text-xs text-white/70'>100% secure payment</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-4 bg-white/5 p-4 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300'>
                        <div className='w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-2xl'>
                            <FaUndo />
                        </div>
                        <div>
                            <h4 className='font-bold text-sm'>Easy Returns</h4>
                            <p className='text-xs text-white/70'>30 days return policy</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-4 bg-white/5 p-4 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300'>
                        <div className='w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-2xl'>
                            <FaPhone />
                        </div>
                        <div>
                            <h4 className='font-bold text-sm'>24/7 Support</h4>
                            <p className='text-xs text-white/70'>Dedicated support</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className='max-w-7xl mx-auto px-8 py-12'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {/* About Section */}
                    <div>
                        <h3 className='text-2xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent'>
                            JKKNIU Mart
                        </h3>
                        <p className='text-white/70 text-sm mb-4 leading-relaxed'>
                            Your trusted online shopping destination for quality products at unbeatable prices. Shop with confidence!
                        </p>
                        <div className='space-y-2'>
                            <div className='flex items-start gap-3 text-sm text-white/80'>
                                <FaMapMarkerAlt className='mt-1 text-blue-400' />
                                <span>JKKNIU Campus, Dhaka, Bangladesh</span>
                            </div>
                            <div className='flex items-center gap-3 text-sm text-white/80'>
                                <FaPhone className='text-green-400' />
                                <span>+880 1234-567890</span>
                            </div>
                            <div className='flex items-center gap-3 text-sm text-white/80'>
                                <FaEnvelope className='text-purple-400' />
                                <span>support@jkkniumart.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className='text-lg font-bold mb-4'>Quick Links</h4>
                        <ul className='space-y-2'>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>About Us</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Shop</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Categories</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Special Offers</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Track Order</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className='text-lg font-bold mb-4'>Customer Service</h4>
                        <ul className='space-y-2'>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Help Center</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Shipping & Delivery</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Return Policy</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Terms & Conditions</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>Privacy Policy</a></li>
                            <li><a href='#' className='text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm'>FAQ</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className='text-lg font-bold mb-4'>Newsletter</h4>
                        <p className='text-white/70 text-sm mb-4'>Subscribe to get special offers and updates!</p>
                        <div className='flex flex-col gap-3'>
                            <input 
                                type='email' 
                                placeholder='Enter your email' 
                                className='px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder:text-white/50 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 backdrop-blur-sm text-sm'
                            />
                            <button className='px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 rounded-lg font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105'>
                                Subscribe
                            </button>
                        </div>

                        {/* Social Media */}
                        <div className='mt-6'>
                            <h4 className='text-sm font-bold mb-3'>Follow Us</h4>
                            <div className='flex gap-3'>
                                <a href='#' className='w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm'>
                                    <FaFacebookF />
                                </a>
                                <a href='#' className='w-10 h-10 bg-white/10 hover:bg-blue-400 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm'>
                                    <FaTwitter />
                                </a>
                                <a href='#' className='w-10 h-10 bg-white/10 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm'>
                                    <FaInstagram />
                                </a>
                                <a href='#' className='w-10 h-10 bg-white/10 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm'>
                                    <FaLinkedinIn />
                                </a>
                                <a href='#' className='w-10 h-10 bg-white/10 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm'>
                                    <FaYoutube />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Methods & Copyright */}
            <div className='border-t border-white/10'>
                <div className='max-w-7xl mx-auto px-8 py-6'>
                    <p className='text-white/70 text-sm text-center'>
                        © 2026 JKKNIU Mart. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;