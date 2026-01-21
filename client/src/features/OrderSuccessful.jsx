import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaShoppingBag, FaHome, FaMapMarkerAlt, FaCreditCard, FaBox } from 'react-icons/fa';
import { useContext } from 'react';
import AuthContext from '../Context/AuthContext';

const OrderSuccessful = () => {
    const { user } = useContext(AuthContext);
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        // Fetch the latest order details
        if (user?.username) {
            fetch(`http://localhost:3000/${user.username}/latest-order`, {
                credentials: 'include'
            })
            .then(response => response.json())
            .then(data => {
                setOrderDetails(data);
            })
            .catch(error => {
                console.error('Error fetching order details:', error);
            });
        }
    }, [user]);

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4'>
            <div className='max-w-4xl mx-auto'>
                {/* Success Banner */}
                <div className='bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-6 text-center'>
                    {/* Success Icon */}
                    <div className='flex justify-center mb-6'>
                        <div className='relative'>
                            <div className='w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce'>
                                <FaCheckCircle className='text-white text-5xl' />
                            </div>
                            <div className='absolute inset-0 w-24 h-24 bg-green-400 rounded-full animate-ping opacity-20'></div>
                        </div>
                    </div>

                    {/* Success Message */}
                    <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-3'>
                        Order Placed Successfully!
                    </h1>
                    <p className='text-gray-600 text-lg mb-6'>
                        Thank you for your purchase. Your order has been confirmed and will be processed shortly.
                    </p>

                    {/* Order Number */}
                    {orderDetails?.orderId && (
                        <div className='bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4 mb-6 inline-block'>
                            <p className='text-sm text-gray-600 mb-1'>Order Number</p>
                            <p className='text-2xl font-bold text-blue-600'>
                                #{orderDetails.orderId}
                            </p>
                        </div>
                    )}

                    {/* Estimated Delivery */}
                    <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block'>
                        <div className='flex items-center gap-2 text-yellow-800'>
                            <FaBox className='text-xl' />
                            <span className='font-semibold'>
                                Estimated Delivery: 3-5 Business Days
                            </span>
                        </div>
                    </div>
                </div>

                {/* Order Details Card */}
                {orderDetails && (
                    <div className='bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6'>
                        <h2 className='text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3'>
                            <FaShoppingBag className='text-blue-600' />
                            Order Details
                        </h2>

                        {/* Items List */}
                        <div className='space-y-4 mb-6 pb-6 border-b border-gray-200'>
                            {orderDetails.items?.map((item, index) => (
                                <div key={index} className='flex gap-4'>
                                    <img
                                        src={item.image || 'https://via.placeholder.com/80'}
                                        alt={item.title}
                                        className='w-20 h-20 object-cover rounded-lg border border-gray-200'
                                    />
                                    <div className='flex-1'>
                                        <h3 className='font-semibold text-gray-800 mb-1'>
                                            {item.title}
                                        </h3>
                                        <p className='text-sm text-gray-600'>
                                            Quantity: {item.quantity}
                                        </p>
                                        <p className='text-lg font-bold text-blue-600 mt-1'>
                                            ৳{(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Payment & Shipping Info */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
                            {/* Shipping Address */}
                            <div className='bg-gray-50 rounded-lg p-4'>
                                <div className='flex items-center gap-2 mb-3'>
                                    <FaMapMarkerAlt className='text-blue-600 text-xl' />
                                    <h3 className='font-bold text-gray-800'>Shipping Address</h3>
                                </div>
                                <div className='text-sm text-gray-600 space-y-1'>
                                    <p className='font-semibold text-gray-800'>{orderDetails.address?.fullName}</p>
                                    <p>{orderDetails.address?.phone}</p>
                                    <p>{orderDetails.address?.street}</p>
                                    <p>{orderDetails.address?.city}, {orderDetails.address?.state}</p>
                                    <p>{orderDetails.address?.zipCode}, {orderDetails.address?.country}</p>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className='bg-gray-50 rounded-lg p-4'>
                                <div className='flex items-center gap-2 mb-3'>
                                    <FaCreditCard className='text-blue-600 text-xl' />
                                    <h3 className='font-bold text-gray-800'>Payment Method</h3>
                                </div>
                                <div className='text-sm text-gray-600'>
                                    <p className='font-semibold text-gray-800'>
                                        {orderDetails.paymentMethod === 'cashOnDelivery' 
                                            ? 'Cash on Delivery' 
                                            : 'Online Payment'}
                                    </p>
                                    {orderDetails.paymentMethod === 'cashOnDelivery' && (
                                        <p className='text-xs text-gray-500 mt-2'>
                                            Pay when you receive your order
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6'>
                            <h3 className='font-bold text-gray-800 mb-4'>Order Summary</h3>
                            <div className='space-y-2 text-sm'>
                                <div className='flex justify-between'>
                                    <span className='text-gray-600'>Subtotal</span>
                                    <span className='font-semibold text-gray-800'>
                                        ৳{orderDetails.subtotal?.toFixed(2)}
                                    </span>
                                </div>
                                <div className='flex justify-between'>
                                    <span className='text-gray-600'>Shipping</span>
                                    <span className='font-semibold text-gray-800'>৳50.00</span>
                                </div>
                                <div className='flex justify-between pt-3 border-t-2 border-blue-200'>
                                    <span className='text-lg font-bold text-gray-800'>Total</span>
                                    <span className='text-2xl font-bold text-blue-600'>
                                        ৳{orderDetails.total?.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <Link
                        to='/'
                        className='bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-md hover:shadow-xl text-center flex items-center justify-center gap-2'
                    >
                        <FaHome />
                        Continue Shopping
                    </Link>
                    <Link
                        to='/profile'
                        className='bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-md hover:shadow-xl text-center flex items-center justify-center gap-2'
                    >
                        <FaShoppingBag />
                        View Orders
                    </Link>
                </div>

                {/* Additional Info */}
                <div className='mt-8 text-center text-gray-600 text-sm'>
                    <p>
                        A confirmation email has been sent to your registered email address.
                    </p>
                    <p className='mt-2'>
                        Need help? Contact our <Link to='/support' className='text-blue-600 hover:underline font-semibold'>customer support</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccessful;