import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';

const BecomeaSeller = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Personal Information
        fullName: '',
        phone: '',
        email: '',
        username: '',
        password: '',
        presentAddress: '',
        emergencyContact: '',
        
        // Business Information
        storeName: '',
        businessType: '',
        businessAddress: '',
        storeDescription: '',
        storeProfilePhoto: null,
        storeBannerPhoto: null,
        // businessCategory: '',
        websiteLink: '',
        
        // Identity Verification
        nidNumber: '',
        nidFront: null,
        nidBack: null,
        profilePhoto: null,
        tradeLicense: null,
        tinBin: '',
        
        // Bank Information
        accountHolderName: '',
        bankName: '',
        branchName: '',
        accountNumber: '',
        mobileWallet: '',
        mobileWalletNumber: '',
        
        // Product Details
        productType: '',
        productSource: '',
        priceRange: '',
        hasWarranty: '',
        
        // Delivery & Return
        preferredCourier: '',
        deliveryArea: '',
        returnPolicy: '',
        handlingTime: '',
        
        // Agreements
        agreeToRules: false,
        confirmLegal: false,
        agreeFees: false,
        confirmAuthenticity: false
    });
    const totalSteps = 7;

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setFormData(prev => ({
                ...prev,
                [name]: files[0]
            }));
        }
    };

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        
        // Create FormData object for file upload
        const submitData = new FormData();
        
        // List of file field keys to skip in text field loop
        const fileFields = ['nidFront', 'nidBack', 'profilePhoto', 'tradeLicense'];
        
        // Append all text fields (skip file fields)
        Object.keys(formData).forEach(key => {
            if (!fileFields.includes(key)) {
                const value = formData[key];
                // Include all values including empty strings and booleans
                if (value !== null && value !== undefined) {
                    submitData.append(key, value);
                }
            }
        });
        
        // Append file fields only if they exist
        if (formData.nidFront) submitData.append('nidFront', formData.nidFront);
        if (formData.nidBack) submitData.append('nidBack', formData.nidBack);
        if (formData.profilePhoto) submitData.append('profilePhoto', formData.profilePhoto);
        if (formData.tradeLicense) submitData.append('tradeLicense', formData.tradeLicense);
        
        // Debug: log what's being sent
        console.log('Sending data to server...');
        for (let [key, value] of submitData.entries()) {
            console.log(key, ':', value);
        }
        
        try {
            const response = await fetch('http://localhost:3000/store/apply', {
                method: 'POST',
                body: submitData,
                credentials: 'include'
            });
            
            if (response.ok) {
                toast.success('Application submitted successfully! We will review your application and contact you soon.', {
                    position: 'top-center',
                    autoClose: 5000
                });
            } else {
                toast.error('Failed to submit application. Please try again.', {
                    position: 'top-center',
                    autoClose: 5000
                });
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            toast.error('An error occurred. Please try again.', {
                position: 'top-center',
                autoClose: 5000
            });
        }
    };

    const renderStepIndicator = () => {
        const steps = [
            { num: 1, label: 'Personal' },
            { num: 2, label: 'Business' },
            { num: 3, label: 'Verification' },
            { num: 4, label: 'Banking' },
            { num: 5, label: 'Products' },
            { num: 6, label: 'Delivery' },
            { num: 7, label: 'Agreement' }
        ];

        return (
            <div className="mb-8">
                <div className="flex justify-between items-center relative">
                    {/* Progress Line */}
                    <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 -z-10">
                        <div 
                            className="h-full bg-blue-600 transition-all duration-300"
                            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
                        ></div>
                    </div>
                    
                    {steps.map((step) => (
                        <div key={step.num} className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                                currentStep >= step.num 
                                    ? 'bg-blue-600 text-white shadow-lg' 
                                    : 'bg-white text-gray-400 border-2 border-gray-300'
                            }`}>
                                {currentStep > step.num ? '✓' : step.num}
                            </div>
                            <span className={`text-xs mt-2 font-medium ${
                                currentStep >= step.num ? 'text-blue-600' : 'text-gray-400'
                            }`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <><div className="min-h-screen py-12 bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                        Become a Seller
                    </h1>
                    <p className="text-lg text-gray-300">
                        Start your online business journey with us
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl rounded-2xl shadow-2xl p-8 md:p-10">
                    {renderStepIndicator()}

                    <form action="http://localhost:3000/store/apply" method="POST" encType="multipart/form-data" onSubmit={handleSubmit}>
                        {/* Step 1: Personal Information */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        ✅ Basic Personal Information
                                    </h2>
                                    <p className="text-gray-300 mb-6">Please provide your accurate personal details</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        required
                                        className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter your full name"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="01XXXXXXXXX"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Username <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleInputChange}
                                            required
                                            className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Choose a username"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Password <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            required
                                            minLength="6"
                                            className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Minimum 6 characters"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Present Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="presentAddress"
                                        value={formData.presentAddress}
                                        onChange={handleInputChange}
                                        required
                                        rows="3"
                                        className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="House/Flat, Road, Area, City, District"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Emergency Contact <span className="text-gray-300">(Optional)</span>
                                    </label>
                                    <input
                                        type="tel"
                                        name="emergencyContact"
                                        value={formData.emergencyContact}
                                        onChange={handleInputChange}
                                        className=" text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="01XXXXXXXXX"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Business Information */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        🏪 Shop Information
                                    </h2>
                                    <p className="text-gray-300 mb-6">Tell us about your business</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Store Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="storeName"
                                        value={formData.storeName}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Your store name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Business Type <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="businessType"
                                        value={formData.businessType}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:text-black"
                                    >
                                        <option value="">Select business type</option>
                                        <option value="individual">Individual Seller / Sole Proprietorship</option>
                                        <option value="partnership">Partnership</option>
                                        <option value="company">Company</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Business Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="businessAddress"
                                        value={formData.businessAddress}
                                        onChange={handleInputChange}
                                        required
                                        rows="3"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Business location address"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Store Description <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="storeDescription"
                                        value={formData.storeDescription}
                                        onChange={handleInputChange}
                                        required
                                        rows="4"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Describe your store, products, and what makes your business unique..."
                                    ></textarea>
                                </div>
{/* 
                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Business Category <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="businessCategory"
                                        value={formData.businessCategory}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select category</option>
                                        <option value="fashion">Fashion & Apparel</option>
                                        <option value="electronics">Electronics & Gadgets</option>
                                        <option value="groceries">Groceries & Food</option>
                                        <option value="beauty">Beauty & Personal Care</option>
                                        <option value="home">Home & Living</option>
                                        <option value="books">Books & Stationery</option>
                                        <option value="sports">Sports & Outdoors</option>
                                        <option value="toys">Toys & Kids</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div> */}
                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Store Profile Photo <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="file"
                                        name="storeProfilePhoto"
                                        onChange={handleFileChange}
                                        required
                                        accept="image/*"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Upload clear photo (JPG, PNG)</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Store Banner Photo <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="file"
                                        name="storeBannerPhoto"
                                        onChange={handleFileChange}
                                        required
                                        accept="image/*"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Upload clear photo (JPG, PNG)</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Website or Facebook Page Link <span className="text-gray-300">(Optional)</span>
                                    </label>
                                    <input
                                        type="url"
                                        name="websiteLink"
                                        value={formData.websiteLink}
                                        onChange={handleInputChange}
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="https://example.com"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Identity & Verification */}
                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        🪪 Identity & Verification (KYC)
                                    </h2>
                                    <p className="text-gray-300 mb-6">Required for safety and authenticity</p>
                                </div>

                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                                    <p className="text-sm text-yellow-800">
                                        ⚠️ All information will be kept confidential and used only for verification purposes.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        NID Number or Passport Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="nidNumber"
                                        value={formData.nidNumber}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter NID or Passport number"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            NID Front Photo <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="file"
                                            name="nidFront"
                                            onChange={handleFileChange}
                                            required
                                            accept="image/*"
                                            className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                        <p className="text-xs text-gray-400 mt-1">Upload clear photo (JPG, PNG)</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            NID Back Photo <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="file"
                                            name="nidBack"
                                            onChange={handleFileChange}
                                            required
                                            accept="image/*"
                                            className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                        <p className="text-xs text-gray-400 mt-1">Upload clear photo (JPG, PNG)</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Recent Profile Photo <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="file"
                                        name="profilePhoto"
                                        onChange={handleFileChange}
                                        required
                                        accept="image/*"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Recent passport-size photo</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Trade License <span className="text-gray-300">(If registered business)</span>
                                    </label>
                                    <input
                                        type="file"
                                        name="tradeLicense"
                                        onChange={handleFileChange}
                                        accept="image/*,application/pdf"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Upload if available (PDF or Image)</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        TIN/BIN Number <span className="text-gray-400">(If available)</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="tinBin"
                                        value={formData.tinBin}
                                        onChange={handleInputChange}
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter TIN/BIN number"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Step 4: Bank & Payment Information */}
                        {currentStep === 4 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        💳 Bank & Payment Information
                                    </h2>
                                    <p className="text-gray-300 mb-6">For withdrawing your earnings</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Account Holder Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="accountHolderName"
                                        value={formData.accountHolderName}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="As per bank account"
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Bank Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="bankName"
                                            value={formData.bankName}
                                            onChange={handleInputChange}
                                            required
                                            className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="e.g., Sonali Bank, Dutch-Bangla Bank"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-white mb-2">
                                            Branch Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="branchName"
                                            value={formData.branchName}
                                            onChange={handleInputChange}
                                            required
                                            className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Branch location"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Account Number <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="accountNumber"
                                        value={formData.accountNumber}
                                        onChange={handleInputChange}
                                        required
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Bank account number"
                                    />
                                </div>

                                <div className="border-t border-gray-200 pt-6 mt-6">
                                    <h3 className="text-lg font-bold text-white mb-4">Mobile Financial Service</h3>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-white mb-2">
                                                Service Type <span className="text-gray-400">(Optional)</span>
                                            </label>
                                            <select
                                                name="mobileWallet"
                                                value={formData.mobileWallet}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            >
                                                <option value="">Select service</option>
                                                <option value="bkash">bKash</option>
                                                <option value="nagad">Nagad</option>
                                                <option value="rocket">Rocket</option>
                                                <option value="upay">Upay</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-white mb-2">
                                                Account/Merchant Number <span className="text-gray-400">(Optional)</span>
                                            </label>
                                            <input
                                                type="tel"
                                                name="mobileWalletNumber"
                                                value={formData.mobileWalletNumber}
                                                onChange={handleInputChange}
                                                className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="01XXXXXXXXX"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 5: Product & Shop Details */}
                        {currentStep === 5 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        📦 Product & Shop Details
                                    </h2>
                                    <p className="text-gray-300 mb-6">Tell us about your products</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Type of Products You Will Sell <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="productType"
                                        value={formData.productType}
                                        onChange={handleInputChange}
                                        required
                                        rows="3"
                                        className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Describe the types of products you plan to sell"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Source of Products <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="productSource"
                                        value={formData.productSource}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select source</option>
                                        <option value="own">Own Production/Manufacturing</option>
                                        <option value="wholesale">Wholesale Purchase</option>
                                        <option value="import">Import</option>
                                        <option value="dropshipping">Dropshipping</option>
                                        <option value="mixed">Mixed Sources</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Average Price Range <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="priceRange"
                                        value={formData.priceRange}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select price range</option>
                                        <option value="under500">Under ৳500</option>
                                        <option value="500-1000">৳500 - ৳1,000</option>
                                        <option value="1000-5000">৳1,000 - ৳5,000</option>
                                        <option value="5000-10000">৳5,000 - ৳10,000</option>
                                        <option value="above10000">Above ৳10,000</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Do Products Have Warranty? <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="hasWarranty"
                                        value={formData.hasWarranty}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select option</option>
                                        <option value="yes">Yes, with warranty</option>
                                        <option value="no">No warranty</option>
                                        <option value="varies">Varies by product</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Step 6: Delivery & Return Policy */}
                        {currentStep === 6 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        🚚 Delivery & Return Policy
                                    </h2>
                                    <p className="text-gray-300 mb-6">Define your shipping and return terms</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Preferred Courier Service <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="preferredCourier"
                                        value={formData.preferredCourier}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select courier</option>
                                        <option value="pathao">Pathao</option>
                                        <option value="steadfast">Steadfast</option>
                                        <option value="redx">RedX</option>
                                        <option value="sundarban">Sundarban Courier</option>
                                        <option value="own">Own Delivery</option>
                                        <option value="flexible">Flexible (Any available)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Delivery Coverage <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="deliveryArea"
                                        value={formData.deliveryArea}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select coverage</option>
                                        <option value="nationwide">Nationwide (All over Bangladesh)</option>
                                        <option value="dhaka">Dhaka City Only</option>
                                        <option value="major">Major Cities Only</option>
                                        <option value="local">Local Area Only</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Handling Time to Ship Order <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="handlingTime"
                                        value={formData.handlingTime}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select handling time</option>
                                        <option value="same-day">Same Day</option>
                                        <option value="1-2">1-2 Business Days</option>
                                        <option value="3-5">3-5 Business Days</option>
                                        <option value="5-7">5-7 Business Days</option>
                                        <option value="7+">More than 7 Days</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-white mb-2">
                                        Return/Refund Policy <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="returnPolicy"
                                        value={formData.returnPolicy}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select policy</option>
                                        <option value="7days">7 Days Return</option>
                                        <option value="14days">14 Days Return</option>
                                        <option value="30days">30 Days Return</option>
                                        <option value="no-return">No Return (Final Sale)</option>
                                        <option value="defective">Return Only for Defective Items</option>
                                    </select>
                                </div>

                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                    <p className="text-sm text-green-800">
                                        ✅ Clear delivery and return policies help build customer trust and reduce disputes.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Step 7: Agreement & Declarations */}
                        {currentStep === 7 && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                                        📜 Agreement & Declarations
                                    </h2>
                                    <p className="text-gray-600 mb-6">Please read and accept the terms</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                                        <input
                                            type="checkbox"
                                            name="agreeToRules"
                                            checked={formData.agreeToRules}
                                            onChange={handleInputChange}
                                            required
                                            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label className="text-sm text-gray-700 flex-1 cursor-pointer">
                                            I accept all marketplace rules and regulations, including seller guidelines, prohibited items list, and community standards. <span className="text-red-500">*</span>
                                        </label>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                                        <input
                                            type="checkbox"
                                            name="confirmLegal"
                                            checked={formData.confirmLegal}
                                            onChange={handleInputChange}
                                            required
                                            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label className="text-sm text-gray-700 flex-1 cursor-pointer">
                                            I confirm that I will not sell any illegal, counterfeit, restricted, or prohibited products including weapons, drugs, fake branded items, or any items banned by law. <span className="text-red-500">*</span>
                                        </label>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                                        <input
                                            type="checkbox"
                                            name="agreeFees"
                                            checked={formData.agreeFees}
                                            onChange={handleInputChange}
                                            required
                                            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label className="text-sm text-gray-700 flex-1 cursor-pointer">
                                            I agree to the commission structure, transaction fees, payment terms, and understand that the platform will deduct applicable charges from my sales. <span className="text-red-500">*</span>
                                        </label>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                                        <input
                                            type="checkbox"
                                            name="confirmAuthenticity"
                                            checked={formData.confirmAuthenticity}
                                            onChange={handleInputChange}
                                            required
                                            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label className="text-sm text-gray-700 flex-1 cursor-pointer">
                                            I confirm that all products I list are authentic, accurately described, properly sourced, and I have the legal right to sell them. I take full responsibility for product quality and authenticity. <span className="text-red-500">*</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="bg-gray-50 border border-gray-300 rounded-lg p-6 mt-6">
                                    <h3 className="font-bold text-gray-900 mb-3">Important Notes:</h3>
                                    <ul className="space-y-2 text-sm text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 mt-1">•</span>
                                            <span>Your application will be reviewed within 3-5 business days</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 mt-1">•</span>
                                            <span>We may contact you for additional information or verification</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 mt-1">•</span>
                                            <span>Providing false information may result in permanent ban</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 mt-1">•</span>
                                            <span>All uploaded documents are encrypted and stored securely</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={prevStep}
                                disabled={currentStep === 1}
                                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                    currentStep === 1
                                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        : 'bg-gray-300 text-gray-800 hover:bg-gray-400 hover:shadow-lg'
                                }`}
                            >
                                ← Previous
                            </button>

                            {currentStep < totalSteps ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:shadow-lg"
                                >
                                    Next →
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 hover:shadow-lg flex items-center gap-2"
                                >
                                    Submit Application ✓
                                </button>
                        )}
                    </div>
                </form>

                    {/* Progress Text */}
                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-500">
                            Step {currentStep} of {totalSteps}
                        </p>
                    </div>
                </div>

                {/* Help Section */}
                <div className="mt-8 bg-white rounded-xl shadow-lg p-6 text-center">
                    <h3 className="font-bold text-gray-900 mb-2">Need Help?</h3>
                    <p className="text-gray-600 mb-4">
                        If you have any questions about the seller registration process
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition">
                            📧 Email Support
                        </button>
                        <button className="px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition">
                            💬 Live Chat
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <ToastContainer />
        </>
        
    );
};

export default BecomeaSeller;