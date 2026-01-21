import React, { useState } from 'react';
import { useContext } from 'react';
import AuthContext from '../Context/AuthContext';
import { 
    FaBoxOpen,
    FaImage,
    FaTag,
    FaDollarSign,
    FaWarehouse,
    FaInfoCircle,
    FaSave,
    FaTimes,
    FaPlus,
    FaTrash,
    FaCheckCircle,
    FaCloudUploadAlt
} from 'react-icons/fa';
import { IoIosPricetag } from "react-icons/io";

const SellerAddProducts = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [images, setImages] = useState([]);
    const [formData, setFormData] = useState({
        // Basic Information
        title: '',
        category: '',
        
        // Product Details
        description: '',
        
        // Pricing & Inventory
        price: '',
        costPerItem: '',
        stock: '',
        
        // Shipping
        weight: '',
        dimensions: { length: '', width: '', height: '' },
        shippingFee: '',
        
        // Additional Info
        warranty: '',
        returnPolicy: '7 days',
        status: 'active'
    });

    const totalSteps = 4;
    const categories = ['Electronics','Fashion','Home & Kitchen','Beauty & Personal Care','Sports & Outdoors','Books','Toys & Games','Health & Wellness','Automotive','Jewelry & Accessories','Office Supplies','Pet Supplies','Baby Products','Furniture','Groceries'];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDimensionChange = (dimension, value) => {
        setFormData(prev => ({
            ...prev,
            dimensions: {
                ...prev.dimensions,
                [dimension]: value
            }
        }));
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            file,
            preview: URL.createObjectURL(file)
        }));
        setImages(prev => [...prev, ...newImages].slice(0, 1)); // Max 1 image
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleArrayFieldChange = (field, index, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].map((item, i) => i === index ? value : item)
        }));
    };

    const addArrayField = (field) => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
    };

    const removeArrayField = (field, index) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const handleSpecificationChange = (index, key, value) => {
        setFormData(prev => ({
            ...prev,
            specifications: prev.specifications.map((spec, i) => 
                i === index ? { ...spec, [key]: value } : spec
            )
        }));
    };

    const addSpecification = () => {
        setFormData(prev => ({
            ...prev,
            specifications: [...prev.specifications, { key: '', value: '' }]
        }));
    };

    const removeSpecification = (index) => {
        setFormData(prev => ({
            ...prev,
            specifications: prev.specifications.filter((_, i) => i !== index)
        }));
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
        const fileFields = ['productPicture'];
        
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
        if (images.length > 0) {
            submitData.append('productPicture', images[0].file);
        }
        
        
        // Debug: log what's being sent
        console.log('Sending data to server...');
        for (let [key, value] of submitData.entries()) {
            console.log(key, ':', value);
        }
        
        try {
            const response = await fetch('http://localhost:3000/store/addproduct', {
                method: 'POST',
                body: submitData,
                credentials: 'include'
            });
            
            // if (response.ok) {
            //     toast.success('Application submitted successfully! We will review your application and contact you soon.', {
            //         position: 'top-center',
            //         autoClose: 5000
            //     });
            // } else {
            //     toast.error('Failed to submit application. Please try again.', {
            //         position: 'top-center',
            //         autoClose: 5000
            //     });
            // }
        } catch (error) {
            console.error('Error submitting form:', error);
            // toast.error('An error occurred. Please try again.', {
            //     position: 'top-center',
            //     autoClose: 5000
            // });
        }
    };

    const renderStepIndicator = () => {
        const steps = [
            { num: 1, label: 'Basic Info' },
            { num: 2, label: 'Details' },
            { num: 3, label: 'Pricing' },
            { num: 4, label: 'Shipping' }
        ];

        return (
            <div className="mb-8">
                <div className="flex justify-between items-center relative">
                    {/* Progress Line */}
                    <div className="absolute top-5 left-0 right-0 h-1 bg-white/20 -z-10">
                        <div 
                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-700 transition-all duration-300"
                            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
                        ></div>
                    </div>
                    
                    {steps.map((step) => (
                        <div key={step.num} className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                                currentStep >= step.num 
                                    ? 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg' 
                                    : 'bg-white/10 text-white/50 border-2 border-white/30'
                            }`}>
                                {currentStep > step.num ? <FaCheckCircle /> : step.num}
                            </div>
                            <span className={`text-xs mt-2 font-medium ${
                                currentStep >= step.num ? 'text-emerald-300' : 'text-white/50'
                            }`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };
    const {user} = useContext(AuthContext);
    console.log(user);
    if(!user) return;
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaPlus className="text-emerald-400" />
                        Add New Product
                    </h1>
                    <p className="text-white/70">Fill in the details to list your product</p>
                </div>
            </div>

            {/* Form Card */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-xl">
                <form action={`http://localhost:3000/store/${user.seller_id}/addproduct`} method="POST" encType="multipart/form-data">
                    {/* Step 1: Basic Information */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                <FaInfoCircle className="text-emerald-400" />
                                Basic Information
                            </h2>
                            <p className="text-white/60 mb-6">Provide basic details about your product</p>
                        </div>

                        {/* Product Images */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-3">
                                Product Images <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="file"
                                name="productPicture"
                                onChange={handleImageUpload}
                                required
                                accept="image/*"
                                className="text-white w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <p className="text-xs text-gray-400 mt-1">Upload clear photo (JPG, PNG)</p>
                        </div>
                        {/* Product Title */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Product Title <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                placeholder="e.g., Wireless Bluetooth Headphones Pro"
                            />
                        </div>

                        {/* Category and Brand */}
                        <div className="grid md:grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Category <span className="text-red-400">*</span>
                                </label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                >
                                    <option value="" className="bg-gray-800">Select category</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat} className="bg-gray-800">{cat}</option>
                                    ))}
                                </select>
                            </div>
                            {/* <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Brand <span className="text-white/50 text-xs">(Optional)</span>
                                </label>
                                <input
                                    type="text"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="e.g., Sony, Apple"
                                />
                            </div> */}
                        </div>

                        {/* SKU */}
                        {/* <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                SKU (Stock Keeping Unit) <span className="text-white/50 text-xs">(Optional)</span>
                            </label>
                            <input
                                type="text"
                                name="sku"
                                value={formData.sku}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                placeholder="e.g., WBH-PRO-001"
                            />
                        </div> */}
                    </div>
                    {/* Step 2: Product Details */}
                    <div className="space-y-6 mt-5">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                <FaTag className="text-emerald-400" />
                                Product Details
                            </h2>
                            <p className="text-white/60 mb-6">Describe your product in detail</p>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Product Description <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                required
                                rows="6"
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                placeholder="Describe your product, its benefits, and what makes it special..."
                            />
                        </div>

                        {/* Specifications */}
                        {/* <div>
                            <label className="block text-sm font-semibold text-white mb-3">
                                Specifications <span className="text-white/50 text-xs">(Optional)</span>
                            </label>
                            {formData.specifications.map((spec, index) => (
                                <div key={index} className="flex gap-3 mb-3">
                                    <input
                                        type="text"
                                        value={spec.key}
                                        onChange={(e) => handleSpecificationChange(index, 'key', e.target.value)}
                                        placeholder="e.g., Battery Life"
                                        className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    <input
                                        type="text"
                                        value={spec.value}
                                        onChange={(e) => handleSpecificationChange(index, 'value', e.target.value)}
                                        placeholder="e.g., 24 hours"
                                        className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeSpecification(index)}
                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={addSpecification}
                                className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30"
                            >
                                <FaPlus className="mr-1" /> Add Specification
                            </button>
                        </div> */}

                        {/* Key Features */}
                        {/* <div>
                            <label className="block text-sm font-semibold text-white mb-3">
                                Key Features <span className="text-white/50 text-xs">(Optional)</span>
                            </label>
                            {formData.features.map((feature, index) => (
                                <div key={index} className="flex gap-3 mb-3">
                                    <input
                                        type="text"
                                        value={feature}
                                        onChange={(e) => handleArrayFieldChange('features', index, e.target.value)}
                                        placeholder="e.g., Noise cancellation technology"
                                        className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    {formData.features.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeArrayField('features', index)}
                                            className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300"
                                        >
                                            <FaTrash />
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => addArrayField('features')}
                                className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30"
                            >
                                <FaPlus className="mr-1" /> Add Feature
                            </button>
                        </div> */}

                        {/* Tags */}
                        {/* <div>
                            <label className="block text-sm font-semibold text-white mb-3">
                                Product Tags <span className="text-white/50 text-xs">(Optional - helps customers find your product)</span>
                            </label>
                            {formData.tags.map((tag, index) => (
                                <div key={index} className="flex gap-3 mb-3">
                                    <input
                                        type="text"
                                        value={tag}
                                        onChange={(e) => handleArrayFieldChange('tags', index, e.target.value)}
                                        placeholder="e.g., wireless, bluetooth, audio"
                                        className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                    {formData.tags.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeArrayField('tags', index)}
                                            className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300"
                                        >
                                            <FaTrash />
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => addArrayField('tags')}
                                className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30"
                            >
                                <FaPlus className="mr-1" /> Add Tag
                            </button>
                        </div> */}
                    </div>

                    {/* Step 3: Pricing & Inventory */}
                    <div className="space-y-6 mt-5">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                <IoIosPricetag />
                                Pricing & Inventory
                            </h2>
                            <p className="text-white/60 mb-6">Set your pricing and manage stock</p>
                        </div>

                        {/* Pricing */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Selling Price <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70">$</span>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        className="w-full pl-8 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                            {/* <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Compare at Price <span className="text-white/50 text-xs">(Optional)</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70">$</span>
                                    <input
                                        type="number"
                                        name="compareAtPrice"
                                        value={formData.compareAtPrice}
                                        onChange={handleInputChange}
                                        min="0"
                                        step="0.01"
                                        className="w-full pl-8 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="0.00"
                                    />
                                </div>
                                <p className="text-xs text-white/50 mt-1">Original price for discount display</p>
                            </div> */}
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Cost per Item <span className="text-white/50 text-xs">(Optional)</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70">$</span>
                                    <input
                                        type="number"
                                        name="costPerItem"
                                        value={formData.costPerItem}
                                        onChange={handleInputChange}
                                        min="0"
                                        step="0.01"
                                        className="w-full pl-8 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="0.00"
                                    />
                                </div>
                                <p className="text-xs text-white/50 mt-1">For profit calculation</p>
                            </div>
                        </div>

                        {/* Inventory */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Stock Quantity <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleInputChange}
                                    required
                                    min="0"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="0"
                                />
                            </div>
                            {/* <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Low Stock Alert Threshold
                                </label>
                                <input
                                    type="number"
                                    name="lowStockThreshold"
                                    value={formData.lowStockThreshold}
                                    onChange={handleInputChange}
                                    min="0"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="10"
                                />
                                <p className="text-xs text-white/50 mt-1">Get notified when stock falls below this</p>
                            </div> */}
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Warranty Period <span className="text-white/50 text-xs">(Optional)</span>
                                </label>
                                <input
                                    type="text"
                                    name="warranty"
                                    value={formData.warranty}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="e.g., 1 year manufacturer warranty"
                                />
                            </div>
                        </div>

                        {/* Warranty and Return Policy */}
                        <div className="grid md:grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">
                                    Return Policy
                                </label>
                                <select
                                    name="returnPolicy"
                                    value={formData.returnPolicy}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                >
                                    <option value="7 days" className="bg-gray-800">7 days return</option>
                                    <option value="14 days" className="bg-gray-800">14 days return</option>
                                    <option value="30 days" className="bg-gray-800">30 days return</option>
                                    <option value="no return" className="bg-gray-800">No return</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Step 4: Shipping */}
                    <div className="space-y-6 mt-5">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                <FaWarehouse className="text-emerald-400" />
                                Shipping Information
                            </h2>
                            <p className="text-white/60 mb-6">Configure shipping details for your product</p>
                        </div>

                        {/* Weight */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Product Weight <span className="text-red-400">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleInputChange}
                                    required
                                    min="0"
                                    step="0.01"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    placeholder="0.00"
                                />
                                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70">kg</span>
                            </div>
                        </div>

                        {/* Dimensions */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Package Dimensions (L × W × H) <span className="text-white/50 text-xs">(Optional)</span>
                            </label>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="relative">
                                    <input
                                        type="number"
                                        name='length'
                                        value={formData.dimensions.length}
                                        onChange={(e) => handleDimensionChange('length', e.target.value)}
                                        min="0"
                                        step="0.1"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="Length"
                                    />
                                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 text-xs">cm</span>
                                </div>
                                <div className="relative">
                                    <input
                                        type="number"
                                        name='width'
                                        value={formData.dimensions.width}
                                        onChange={(e) => handleDimensionChange('width', e.target.value)}
                                        min="0"
                                        step="0.1"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="Width"
                                    />
                                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 text-xs">cm</span>
                                </div>
                                <div className="relative">
                                    <input
                                        type="number"
                                        name='height'
                                        value={formData.dimensions.height}
                                        onChange={(e) => handleDimensionChange('height', e.target.value)}
                                        min="0"
                                        step="0.1"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        placeholder="Height"
                                    />
                                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 text-xs">cm</span>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Fee */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Shipping Fee
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70">$</span>
                                <input
                                    type="number"
                                    name="shippingFee"
                                    value={formData.shippingFee}
                                    onChange={handleInputChange}
                                    min="0"
                                    step="0.01"
                                    disabled={formData.freeShipping}
                                    className="w-full pl-8 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {/* Free Shipping */}
                        {/* <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/10">
                            <input
                                type="checkbox"
                                name="freeShipping"
                                checked={formData.freeShipping}
                                onChange={handleInputChange}
                                className="w-5 h-5 text-emerald-600 bg-white/10 border-white/30 rounded focus:ring-emerald-500"
                            />
                            <label className="text-white font-semibold">
                                Offer Free Shipping
                            </label>
                        </div> */}

                        {/* Product Status */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">
                                Product Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="active" className="bg-gray-800">Active (Visible to customers)</option>
                                <option value="draft" className="bg-gray-800">Draft (Not visible)</option>
                            </select>
                        </div>

                        {/* Success Message Box */}
                        <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-lg p-4 mb-5">
                            <p className="text-emerald-300 text-sm flex items-center gap-2">
                                <FaCheckCircle /> Review all information before submitting
                            </p>
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                   <div className='w-full flex justify-center'>
                        <button
                            type="submit"
                            className="btn bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white border-none shadow-lg"
                        >
                            <FaSave className="mr-2" /> Publish Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SellerAddProducts;