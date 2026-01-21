import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaMapMarkerAlt } from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';
import { useContext } from 'react';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const cartItems = location.state || [];
    const {user} = useContext(AuthContext);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('COD');
    const [address, setAddress] = useState({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Bangladesh'
    });
    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const calculateTotal = () => {
        const subtotal = calculateSubtotal();
        const shipping = 50;
        return subtotal + shipping;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAddress(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validate all fields are filled
        const requiredFields = ['fullName', 'phone', 'street', 'city', 'state', 'zipCode'];
        const isValid = requiredFields.every(field => address[field].trim() !== '');
        console.log(cartItems, address, paymentMethod, calculateTotal());
        if (!isValid) {
            alert('Please fill in all required fields');
            return;
        }
        if(paymentMethod === ''){
            alert('Please select a payment method');
            return;
        }
        else if(paymentMethod === 'cashOnDelivery'){
            fetch(`http://localhost:3000/${user.username}/order`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ cartItems, address, paymentMethod, paymentStatus, total: calculateTotal() }),
            });
            navigate(`/${user.username}/order-successful`);
            return;
        }
        setPaymentStatus(paymentMethod === 'onlinePayment' ? 'pending' : 'COD');
        // Navigate to payment with cart items and address
        navigate(`/${user.username}/cart/checkout/payment`, { state: { cartItems, address, paymentMethod, paymentStatus, total: calculateTotal() } });
        
    };
    cartItems?.map(item => {
        item.totalPrice = item.price * item.quantity;
        return item;
    });
    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Header */}
                <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
                    <div className='flex items-center gap-3'>
                        <FaShoppingBag className="text-3xl text-blue-600" />
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Checkout</h1>
                            <p className='text-gray-600 mt-1'>Complete your order</p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    {/* Shipping Address Form */}
                    <div className='lg:col-span-2'>
                        <div className='bg-white rounded-lg shadow-md p-6'>
                            <div className='flex items-center gap-2 mb-6'>
                                <FaMapMarkerAlt className="text-2xl text-blue-600" />
                                <h2 className='text-2xl font-bold text-gray-800'>Shipping Address</h2>
                            </div>

                            <form onSubmit={handleSubmit} className='space-y-4'>
                                {/* Full Name */}
                                <div>
                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                        Full Name <span className='text-red-500'>*</span>
                                    </label>
                                    <input
                                        type='text'
                                        name='fullName'
                                        value={address.fullName}
                                        onChange={handleInputChange}
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                        placeholder='Enter your full name'
                                        required
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                        Phone Number <span className='text-red-500'>*</span>
                                    </label>
                                    <input
                                        type='tel'
                                        name='phone'
                                        value={address.phone}
                                        onChange={handleInputChange}
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                        placeholder='Enter your phone number'
                                        required
                                    />
                                </div>

                                {/* Street Address */}
                                <div>
                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                        Street Address <span className='text-red-500'>*</span>
                                    </label>
                                    <textarea
                                        name='street'
                                        value={address.street}
                                        onChange={handleInputChange}
                                        rows='3'
                                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none'
                                        placeholder='House number, street name, area'
                                        required
                                    />
                                </div>

                                {/* City and State */}
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                            City <span className='text-red-500'>*</span>
                                        </label>
                                        <input
                                            type='text'
                                            name='city'
                                            value={address.city}
                                            onChange={handleInputChange}
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                            placeholder='City'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                            State/Division <span className='text-red-500'>*</span>
                                        </label>
                                        <input
                                            type='text'
                                            name='state'
                                            value={address.state}
                                            onChange={handleInputChange}
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                            placeholder='State/Division'
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Zip Code and Country */}
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                            Zip Code <span className='text-red-500'>*</span>
                                        </label>
                                        <input
                                            type='text'
                                            name='zipCode'
                                            value={address.zipCode}
                                            onChange={handleInputChange}
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                            placeholder='Zip Code'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                            Country
                                        </label>
                                        <input
                                            type='text'
                                            name='country'
                                            value={address.country}
                                            onChange={handleInputChange}
                                            className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                                            readOnly
                                        />
                                    </div>
                                </div>
                                <div className='grid grid-cols-1 gap-4'>
                                    <div>
                                        <select
                                        name="paymentMethod"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        value={paymentMethod}
                                        onChange={(e) => setPaymentMethod(e.target.value)} // update state on change
                                        >
                                        <option value="">Select Payment Method</option>
                                        <option value="onlinePayment">Online Payment</option>
                                        <option value="cashOnDelivery">Cash on Delivery</option>
                                        </select>
                                    </div>
                                </div>
                                {/* Submit Button */}
                                <button
                                    type='submit'
                                    className='w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-md hover:shadow-xl'
                                    onClick={handleSubmit}
                                >
                                    Proceed to Payment
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-lg shadow-md p-6 sticky top-4'>
                            <h2 className='text-2xl font-bold text-gray-800 mb-6'>Order Summary</h2>
                            
                            {/* Cart Items */}
                            <div className='space-y-4 mb-6 max-h-64 overflow-y-auto'>
                                {cartItems.map((item) => (
                                    <div key={item.product_id} className='flex gap-3 pb-4 border-b border-gray-200'>
                                        <img
                                            src={item.image || 'https://via.placeholder.com/80'}
                                            alt={item.title}
                                            className='w-16 h-16 object-cover rounded-lg border border-gray-200'
                                        />
                                        <div className='flex-1'>
                                            <h3 className='text-sm font-semibold text-gray-800 line-clamp-2'>
                                                {item.title}
                                            </h3>
                                            <p className='text-xs text-gray-600 mt-1'>
                                                Qty: {item.quantity}
                                            </p>
                                            <p className='text-sm font-bold text-blue-600 mt-1'>
                                                ৳{(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Price Breakdown */}
                            <div className='space-y-3 mb-6'>
                                <div className='flex justify-between items-center pb-2 border-b border-gray-200'>
                                    <span className='text-gray-600'>Subtotal</span>
                                    <span className='text-lg font-semibold text-gray-800'>
                                        ৳{calculateSubtotal().toFixed(2)}
                                    </span>
                                </div>
                                
                                <div className='flex justify-between items-center pb-2 border-b border-gray-200'>
                                    <span className='text-gray-600'>Shipping</span>
                                    <span className='text-lg font-semibold text-gray-800'>
                                        ৳50.00
                                    </span>
                                </div>
                                
                                <div className='flex justify-between items-center pt-2'>
                                    <span className='text-xl font-bold text-gray-800'>Total</span>
                                    <span className='text-2xl font-bold text-blue-600'>
                                        ৳{calculateTotal().toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {/* Security Badge */}
                            <div className='bg-green-50 border border-green-200 rounded-lg p-4'>
                                <div className='flex items-center gap-2'>
                                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className='text-sm font-semibold text-green-800'>
                                        Secure Checkout
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;