import React from 'react';
import { useContext } from 'react';
import { useEffect } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const {user} = useContext(AuthContext);
    const [cart, setCart] = useState([]);
    var total;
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

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        // Update cart locally
        setCart(cart.map(item => 
            item.product_id === productId ? { ...item, quantity: newQuantity } : item
        ));
        // TODO: Send update to server
        fetch('http://localhost:3000/cart/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: user.username, product_id: productId, quantity: newQuantity }),
        });
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.product_id !== productId));
        // TODO: Send delete request to server
        fetch('http://localhost:3000/cart/delete', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: user.username, product_id: productId, total:total }),
        });
    };

    const calculateSubtotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const calculateTotal = () => {
        const subtotal = calculateSubtotal();
        const shipping = subtotal > 0 ? 50 : 0; // ৳50 shipping
        total = subtotal + shipping;
        return subtotal + shipping;
    };

    return (
        <div className='min-h-screen py-8'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl'>
                {/* Cart Header */}
                <div className='bg-white rounded-lg shadow-md p-6 my-6'>
                    <div className='flex items-center gap-3'>
                        <FaShoppingCart className="text-3xl text-blue-600" />
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Shopping Cart</h1>
                            <p className='text-gray-600 mt-1'>
                                {cart.length === 0 ? 'Your cart is empty' : `${cart.length} ${cart.length === 1 ? 'item' : 'items'} in your cart`}
                            </p>
                        </div>
                    </div>
                </div>

                {cart.length === 0 ? (
                    /* Empty Cart State */
                    <div className='bg-white rounded-lg shadow-md p-12 text-center'>
                        <div className='max-w-md mx-auto'>
                            <div className='bg-gray-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6'>
                                <FaShoppingCart className="text-6xl text-gray-400" />
                            </div>
                            <h2 className='text-2xl font-bold text-gray-800 mb-3'>
                                Your Cart is Empty
                            </h2>
                            <p className='text-gray-600 mb-6'>
                                Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
                            </p>
                            <Link 
                                to='/'
                                className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105'
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                        {/* Cart Items */}
                        <div className='lg:col-span-2 space-y-4'>
                            {cart.map((item) => (
                                <div key={item.product_id} className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-300'>
                                    <div className='flex flex-col sm:flex-row gap-6'>
                                        {/* Product Image */}
                                        <div className='flex-shrink-0'>
                                            <img
                                                src={item.image || 'https://via.placeholder.com/150'}
                                                alt={item.title}
                                                className='w-32 h-32 object-cover rounded-lg border border-gray-200'
                                            />
                                        </div>

                                        {/* Product Details */}
                                        <div className='flex-1 flex flex-col justify-between'>
                                            <div>
                                                <h3 className='text-xl font-bold text-gray-800 mb-2'>
                                                    {item.title}
                                                </h3>
                                                <p className='text-gray-600 mb-3'>
                                                    {item.description?.substring(0, 100)}...
                                                </p>
                                                <div className='flex items-center gap-2 mb-4'>
                                                    <span className='text-2xl font-bold text-blue-600'>
                                                        ৳{item.price}
                                                    </span>
                                                    <span className='text-sm text-gray-500'>per item</span>
                                                </div>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className='flex items-center justify-between flex-wrap gap-4'>
                                                <div className='flex items-center gap-3'>
                                                    <span className='text-gray-700 font-semibold'>Quantity:</span>
                                                    <div className='flex items-center gap-2 border border-gray-300 rounded-lg'>
                                                        <button
                                                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                                                            className='px-3 py-2 hover:bg-gray-100 transition duration-200 font-bold text-gray-700'
                                                        >
                                                            -
                                                        </button>
                                                        <span className='px-4 py-2 font-semibold text-gray-800 border-x border-gray-300'>
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                                                            className='px-3 py-2 hover:bg-gray-100 transition duration-200 font-bold text-gray-700'
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Item Total & Remove */}
                                                <div className='flex items-center gap-4'>
                                                    <div className='text-right'>
                                                        <p className='text-sm text-gray-500'>Subtotal</p>
                                                        <p className='text-xl font-bold text-gray-800'>
                                                            ৳{(item.price * item.quantity).toFixed(2)}
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.product_id)}
                                                        className='text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition duration-200'
                                                        title='Remove from cart'
                                                    >
                                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className='lg:col-span-1'>
                            <div className='bg-white rounded-lg shadow-md p-6 sticky top-4 mb-6'>
                                <h2 className='text-2xl font-bold text-gray-800 mb-6'>Order Summary</h2>
                                
                                <div className='space-y-4 mb-6'>
                                    <div className='flex justify-between items-center pb-3 border-b border-gray-200'>
                                        <span className='text-gray-600'>Subtotal</span>
                                        <span className='text-lg font-semibold text-gray-800'>
                                            ৳{calculateSubtotal().toFixed(2)}
                                        </span>
                                    </div>
                                    
                                    <div className='flex justify-between items-center pb-3 border-b border-gray-200'>
                                        <span className='text-gray-600'>Shipping</span>
                                        <span className='text-lg font-semibold text-gray-800'>
                                            ৳50.00
                                        </span>
                                    </div>
                                    
                                    <div className='flex justify-between items-center pb-3 border-b border-gray-200'>
                                        <span className='text-gray-600'>Tax</span>
                                        <span className='text-lg font-semibold text-gray-800'>
                                            ৳0.00
                                        </span>
                                    </div>
                                    
                                    <div className='flex justify-between items-center pt-2'>
                                        <span className='text-xl font-bold text-gray-800'>Total</span>
                                        <span className='text-2xl font-bold text-blue-600'>
                                            ৳{calculateTotal().toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <Link to={`/${user.username}/cart/checkout`} state={cart}><button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 mb-3'>
                                    Proceed to Checkout
                                </button></Link>
                                
                                <a 
                                    href='/'
                                    className='block w-full text-center bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-300'
                                >
                                    Continue Shopping
                                </a>

                                {/* Benefits Section */}
                                <div className='mt-6 pt-6 border-t border-gray-200 space-y-3'>
                                    <div className='flex items-center gap-3 text-sm text-gray-600'>
                                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Secure checkout</span>
                                    </div>
                                    <div className='flex items-center gap-3 text-sm text-gray-600'>
                                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Free returns within 30 days</span>
                                    </div>
                                    <div className='flex items-center gap-3 text-sm text-gray-600'>
                                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Fast delivery</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;