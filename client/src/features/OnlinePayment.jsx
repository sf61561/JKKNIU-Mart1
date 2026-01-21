import React, { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCreditCard, FaTimes, FaMobileAlt, FaLock, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';
import nagad from '/nagad logo.png';

const OnlinePayment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const { cartItems, address, total, paymentMethod } = location.state || {};

    const [selectedMethod, setSelectedMethod] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [step, setStep] = useState(1);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const paymentMethods = [
        {
            id: 'bkash',
            name: 'bKash',
            logo: 'https://freelogopng.com/images/all_img/1656227518bkash-logo-png.png',
            color: 'from-pink-500 to-pink-700',
            bgColor: 'bg-pink-50',
            borderColor: 'border-pink-200',
            textColor: 'text-pink-700'
        },
        {
            id: 'nagad',
            name: 'Nagad',
            logo: nagad,
            color: 'from-orange-500 to-red-600',
            bgColor: 'bg-orange-50',
            borderColor: 'border-orange-200',
            textColor: 'text-orange-700'
        },
        {
            id: 'rocket',
            name: 'Rocket',
            logo: 'https://static.vecteezy.com/system/resources/previews/068/706/013/non_2x/rocket-color-logo-mobile-banking-icon-free-png.png',
            color: 'from-purple-500 to-purple-700',
            bgColor: 'bg-purple-50',
            borderColor: 'border-purple-200',
            textColor: 'text-purple-700'
        }
    ];

    const handleMethodSelect = (method) => {
        setSelectedMethod(method);
        setShowModal(true);
        setStep(1);
        setError('');
        setPhoneNumber('');
        setVerificationCode('');
        setPin('');
        setIsSuccess(false);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedMethod(null);
        setStep(1);
        setError('');
        setPhoneNumber('');
        setVerificationCode('');
        setPin('');
        setIsSuccess(false);
    };

    const generateTransactionId = () => {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000);
        return `TXN${timestamp}${random}`;
    };

    const handleNext = () => {
        setError('');

        if (step === 1) {
            // Validate phone number
            const phoneRegex = /^01[3-9]\d{8}$/;
            if (!phoneNumber) {
                setError('Please enter your phone number');
                return;
            }
            if (!phoneRegex.test(phoneNumber)) {
                setError('Please enter a valid Bangladeshi phone number');
                return;
            }
            setStep(2);
        } else if (step === 2) {
            // Validate verification code
            if (!verificationCode) {
                setError('Please enter the verification code');
                return;
            }
            if (verificationCode !== '123456') {
                setError('Invalid verification code. Use: 123456');
                return;
            }
            setStep(3);
        } else if (step === 3) {
            // Validate PIN
            if (!pin) {
                setError('Please enter your PIN');
                return;
            }
            if (pin !== '12345') {
                setError('Invalid PIN. Use: 12345');
                return;
            }
            // Process payment
            const txnId = generateTransactionId();
            setTransactionId(txnId);
            setIsSuccess(true);
            setStep(4);
        }
    };

    const handleComplete = () => {
        // Navigate to order successful page
        const paymentStatus = 'paid';
        fetch(`http://localhost:3000/${user.username}/order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cartItems, address, paymentMethod, paymentStatus, total }),
        });
        fetch(`http://localhost:3000/store/order/${user.username}/payment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cartItems,phoneNumber:phoneNumber, paymentMethod: selectedMethod, payment_amount: total, transaction_id: transactionId }),
        });
        navigate(`/${user.username}/order-successful`);
    };

    if (!cartItems || !address) {
        return (
            <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center'>
                <div className='bg-white rounded-2xl shadow-xl p-8 text-center'>
                    <p className='text-xl text-gray-800 mb-4'>No payment information found</p>
                    <button
                        onClick={() => navigate('/')}
                        className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold'
                    >
                        Go to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4'>
            <div className='max-w-5xl mx-auto'>
                {/* Header */}
                <div className='bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6'>
                    <div className='flex items-center gap-3 mb-4'>
                        <div className='w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg'>
                            <FaCreditCard className='text-white text-2xl' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Online Payment</h1>
                            <p className='text-gray-600 mt-1'>Choose your preferred payment method</p>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className='bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4 mt-4'>
                        <div className='flex justify-between items-center'>
                            <span className='text-gray-700 font-semibold'>Total Amount:</span>
                            <span className='text-3xl font-bold text-blue-600'>৳{total?.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className='bg-white rounded-2xl shadow-xl p-6 md:p-8'>
                    <h2 className='text-2xl font-bold text-gray-800 mb-6'>Select Payment Method</h2>
                    
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                        {paymentMethods.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => handleMethodSelect(method)}
                                className={`${method.bgColor} ${method.borderColor} border-2 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 group`}
                            >
                                <div className='flex flex-col items-center gap-4'>
                                    <div className='w-24 h-24 bg-white rounded-xl shadow-md flex items-center justify-center p-3 group-hover:shadow-lg transition-shadow'>
                                        <img
                                            src={method.logo}
                                            alt={method.name}
                                            className='w-full h-full object-contain'
                                        />
                                    </div>
                                    <h3 className={`text-xl font-bold ${method.textColor}`}>
                                        {method.name}
                                    </h3>
                                    <div className={`w-full bg-gradient-to-r ${method.color} text-white py-2 px-4 rounded-lg font-semibold text-center`}>
                                        Pay Now
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Payment Modal */}
                {showModal && selectedMethod && (
                    <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                        <div className='bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto'>
                            {/* Modal Header */}
                            <div className={`bg-gradient-to-r ${selectedMethod.color} p-6 rounded-t-2xl relative`}>
                                <button
                                    onClick={closeModal}
                                    className='absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors'
                                >
                                    <FaTimes />
                                </button>
                                <div className='flex items-center gap-4'>
                                    <div className='w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center p-2'>
                                        <img
                                            src={selectedMethod.logo}
                                            alt={selectedMethod.name}
                                            className='w-full h-full object-contain'
                                        />
                                    </div>
                                    <div className='text-white'>
                                        <h3 className='text-2xl font-bold'>{selectedMethod.name}</h3>
                                        <p className='text-white/90 text-sm'>Step {step} of 4</p>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className='p-6'>
                                {!isSuccess ? (
                                    <>
                                        {/* Step 1: Phone Number */}
                                        {step === 1 && (
                                            <div className='space-y-4'>
                                                <div className='flex items-center gap-2 mb-4'>
                                                    <div className='w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center'>
                                                        <FaMobileAlt className='text-blue-600 text-xl' />
                                                    </div>
                                                    <h4 className='text-lg font-bold text-gray-800'>Enter Phone Number</h4>
                                                </div>
                                                
                                                <div>
                                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                                        {selectedMethod.name} Account Number
                                                    </label>
                                                    <input
                                                        type='tel'
                                                        value={phoneNumber}
                                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                                        placeholder='01XXXXXXXXX'
                                                        maxLength='11'
                                                        className='w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold'
                                                    />
                                                    <p className='text-xs text-gray-500 mt-2'>
                                                        Enter your 11-digit mobile number
                                                    </p>
                                                </div>

                                                <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
                                                    <p className='text-sm text-blue-800'>
                                                        <strong>Amount to pay:</strong> ৳{total?.toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Step 2: Verification Code */}
                                        {step === 2 && (
                                            <div className='space-y-4'>
                                                <div className='flex items-center gap-2 mb-4'>
                                                    <div className='w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center'>
                                                        <FaLock className='text-green-600 text-xl' />
                                                    </div>
                                                    <h4 className='text-lg font-bold text-gray-800'>Enter Verification Code</h4>
                                                </div>
                                                
                                                <div className='bg-green-50 border border-green-200 rounded-lg p-4 mb-4'>
                                                    <p className='text-sm text-green-800'>
                                                        A verification code has been sent to <strong>{phoneNumber}</strong>
                                                    </p>
                                                </div>

                                                <div>
                                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                                        6-Digit Verification Code
                                                    </label>
                                                    <input
                                                        type='text'
                                                        value={verificationCode}
                                                        onChange={(e) => setVerificationCode(e.target.value)}
                                                        placeholder='Enter code (123456)'
                                                        maxLength='6'
                                                        className='w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold text-center tracking-widest'
                                                    />
                                                    <p className='text-xs text-gray-500 mt-2'>
                                                        Demo code: <strong className='text-blue-600'>123456</strong>
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Step 3: PIN */}
                                        {step === 3 && (
                                            <div className='space-y-4'>
                                                <div className='flex items-center gap-2 mb-4'>
                                                    <div className='w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center'>
                                                        <FaLock className='text-purple-600 text-xl' />
                                                    </div>
                                                    <h4 className='text-lg font-bold text-gray-800'>Enter PIN</h4>
                                                </div>
                                                
                                                <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4'>
                                                    <p className='text-sm text-yellow-800'>
                                                        <strong>Amount:</strong> ৳{total?.toFixed(2)} will be deducted from your {selectedMethod.name} account
                                                    </p>
                                                </div>

                                                <div>
                                                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                                        {selectedMethod.name} PIN
                                                    </label>
                                                    <input
                                                        type='password'
                                                        value={pin}
                                                        onChange={(e) => setPin(e.target.value)}
                                                        placeholder='Enter PIN (12345)'
                                                        maxLength='5'
                                                        className='w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-semibold text-center tracking-widest'
                                                    />
                                                    <p className='text-xs text-gray-500 mt-2'>
                                                        Demo PIN: <strong className='text-blue-600'>12345</strong>
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Error Message */}
                                        {error && (
                                            <div className='bg-red-50 border-2 border-red-200 rounded-lg p-3 mt-4'>
                                                <p className='text-sm text-red-700 font-semibold text-center'>{error}</p>
                                            </div>
                                        )}

                                        {/* Action Button */}
                                        <button
                                            onClick={handleNext}
                                            className={`w-full mt-6 bg-gradient-to-r ${selectedMethod.color} hover:opacity-90 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
                                        >
                                            <span>{step === 3 ? 'Confirm Payment' : 'Next'}</span>
                                            <FaArrowRight />
                                        </button>
                                    </>
                                ) : (
                                    /* Step 4: Success */
                                    <div className='text-center py-6'>
                                        <div className='flex justify-center mb-6'>
                                            <div className='relative'>
                                                <div className='w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce'>
                                                    <FaCheckCircle className='text-white text-5xl' />
                                                </div>
                                                <div className='absolute inset-0 w-24 h-24 bg-green-400 rounded-full animate-ping opacity-20'></div>
                                            </div>
                                        </div>

                                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>
                                            Payment Successful!
                                        </h3>
                                        <p className='text-gray-600 mb-6'>
                                            Your payment has been processed successfully
                                        </p>

                                        <div className='bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4 mb-6'>
                                            <p className='text-sm text-gray-600 mb-1'>Transaction ID</p>
                                            <p className='text-xl font-bold text-blue-600 break-all'>
                                                {transactionId}
                                            </p>
                                        </div>

                                        <div className='space-y-2 mb-6 text-left bg-gray-50 rounded-lg p-4'>
                                            <div className='flex justify-between text-sm'>
                                                <span className='text-gray-600'>Payment Method:</span>
                                                <span className='font-semibold text-gray-800'>{selectedMethod.name}</span>
                                            </div>
                                            <div className='flex justify-between text-sm'>
                                                <span className='text-gray-600'>Phone Number:</span>
                                                <span className='font-semibold text-gray-800'>{phoneNumber}</span>
                                            </div>
                                            <div className='flex justify-between text-sm border-t pt-2'>
                                                <span className='text-gray-600'>Amount Paid:</span>
                                                <span className='text-lg font-bold text-green-600'>৳{total?.toFixed(2)}</span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleComplete}
                                            className='w-full bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'
                                        >
                                            Complete Order
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OnlinePayment;