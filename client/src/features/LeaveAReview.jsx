import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaCamera, FaCheckCircle, FaBox } from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const LeaveAReview = () => {
    const { user } = useContext(AuthContext);
    const { orderId, productId } = useParams();
    const navigate = useNavigate();
    
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviewTitle, setReviewTitle] = useState('');
    const [reviewText, setReviewText] = useState('');
    const [images, setImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch product details
        if (productId) {
            fetch(`http://localhost:3000/products/${productId}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching product:', error);
                setLoading(false);
            });
        }
    }, [productId]);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => URL.createObjectURL(file));
        setImages([...images, ...newImages].slice(0, 5)); // Max 5 images
    };

    const removeImage = (index) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (rating === 0) {
            alert('Please select a rating');
            return;
        }

        if (!reviewText.trim()) {
            alert('Please write a review');
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            
            // Redirect after 3 seconds
            setTimeout(() => {
                navigate('/track-orders');
            }, 3000);
        }, 1500);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4'>
                <div className='bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center'>
                    <div className='flex justify-center mb-6'>
                        <div className='relative'>
                            <div className='w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce'>
                                <FaCheckCircle className='text-white text-5xl' />
                            </div>
                            <div className='absolute inset-0 w-24 h-24 bg-green-400 rounded-full animate-ping opacity-20'></div>
                        </div>
                    </div>
                    <h2 className='text-3xl font-bold text-gray-800 mb-3'>
                        Review Submitted!
                    </h2>
                    <p className='text-gray-600 mb-6'>
                        Thank you for sharing your experience. Your review helps others make informed decisions.
                    </p>
                    <div className='flex gap-3 justify-center'>
                        <button
                            onClick={() => navigate('/track-orders')}
                            className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300'
                        >
                            Back to Orders
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4'>
            <div className='max-w-4xl mx-auto'>
                {/* Header */}
                <div className='bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6'>
                    <div className='flex items-center gap-3 mb-4'>
                        <div className='w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg'>
                            <FaStar className='text-white text-2xl' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Leave a Review</h1>
                            <p className='text-gray-600 mt-1'>Share your experience with this product</p>
                        </div>
                    </div>
                </div>

                {/* Product Info */}
                {product && (
                    <div className='bg-white rounded-2xl shadow-xl p-6 mb-6'>
                        <h3 className='text-lg font-semibold text-gray-800 mb-4'>Product Details</h3>
                        <div className='flex items-center gap-4'>
                            <img
                                src={product.image || 'https://via.placeholder.com/100'}
                                alt={product.title}
                                className='w-20 h-20 rounded-lg object-cover border-2 border-gray-200'
                            />
                            <div>
                                <h4 className='font-bold text-gray-800'>{product.title}</h4>
                                <p className='text-sm text-gray-600'>{product.category}</p>
                                <p className='text-lg font-bold text-blue-600 mt-1'>৳{product.price}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Review Form */}
                <form onSubmit={handleSubmit} className='bg-white rounded-2xl shadow-xl p-6 md:p-8'>
                    {/* Rating Section */}
                    <div className='mb-8'>
                        <label className='block text-lg font-bold text-gray-800 mb-4'>
                            Rate this product <span className='text-red-500'>*</span>
                        </label>
                        <div className='flex items-center gap-2'>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type='button'
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    className='transition-transform duration-200 hover:scale-125 focus:outline-none'
                                >
                                    <FaStar
                                        className={`text-5xl ${
                                            star <= (hoverRating || rating)
                                                ? 'text-yellow-400'
                                                : 'text-gray-300'
                                        }`}
                                    />
                                </button>
                            ))}
                            {rating > 0 && (
                                <span className='ml-4 text-2xl font-bold text-gray-800'>
                                    {rating}.0
                                </span>
                            )}
                        </div>
                        {rating > 0 && (
                            <p className='text-sm text-gray-600 mt-2'>
                                {rating === 1 && '😞 Poor'}
                                {rating === 2 && '😐 Fair'}
                                {rating === 3 && '🙂 Good'}
                                {rating === 4 && '😊 Very Good'}
                                {rating === 5 && '🤩 Excellent'}
                            </p>
                        )}
                    </div>

                    {/* Review Title */}
                    <div className='mb-6'>
                        <label className='block text-sm font-bold text-gray-700 mb-2'>
                            Review Title (Optional)
                        </label>
                        <input
                            type='text'
                            value={reviewTitle}
                            onChange={(e) => setReviewTitle(e.target.value)}
                            placeholder='Summarize your experience (e.g., "Great quality!")'
                            maxLength='100'
                            className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300'
                        />
                        <p className='text-xs text-gray-500 mt-1'>
                            {reviewTitle.length}/100 characters
                        </p>
                    </div>

                    {/* Review Text */}
                    <div className='mb-6'>
                        <label className='block text-sm font-bold text-gray-700 mb-2'>
                            Your Review <span className='text-red-500'>*</span>
                        </label>
                        <textarea
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder='Share details about your experience with this product...'
                            rows='6'
                            maxLength='1000'
                            className='w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 resize-none'
                            required
                        />
                        <p className='text-xs text-gray-500 mt-1'>
                            {reviewText.length}/1000 characters
                        </p>
                    </div>

                    {/* Image Upload */}
                    <div className='mb-8'>
                        <label className='block text-sm font-bold text-gray-700 mb-3'>
                            Add Photos (Optional)
                        </label>
                        <div className='grid grid-cols-5 gap-4'>
                            {images.map((image, index) => (
                                <div key={index} className='relative group'>
                                    <img
                                        src={image}
                                        alt={`Review ${index + 1}`}
                                        className='w-full h-24 object-cover rounded-lg border-2 border-gray-300'
                                    />
                                    <button
                                        type='button'
                                        onClick={() => removeImage(index)}
                                        className='absolute top-1 right-1 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold'
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                            {images.length < 5 && (
                                <label className='w-full h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-yellow-500 hover:bg-yellow-50 transition-all duration-300'>
                                    <FaCamera className='text-2xl text-gray-400 mb-1' />
                                    <span className='text-xs text-gray-500'>Add Photo</span>
                                    <input
                                        type='file'
                                        accept='image/*'
                                        multiple
                                        onChange={handleImageUpload}
                                        className='hidden'
                                    />
                                </label>
                            )}
                        </div>
                        <p className='text-xs text-gray-500 mt-2'>
                            You can upload up to 5 photos
                        </p>
                    </div>

                    {/* Submit Button */}
                    <div className='flex gap-4'>
                        <button
                            type='button'
                            onClick={() => navigate(-1)}
                            className='flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 px-6 rounded-xl transition duration-300'
                        >
                            Cancel
                        </button>
                        <button
                            type='submit'
                            disabled={isSubmitting || rating === 0}
                            className='flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-105 disabled:scale-100 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'
                        >
                            {isSubmitting ? (
                                <>
                                    <div className='animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white'></div>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <FaStar />
                                    Submit Review
                                </>
                            )}
                        </button>
                    </div>
                </form>

                {/* Tips Section */}
                <div className='bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mt-6'>
                    <h3 className='font-bold text-blue-800 mb-3 flex items-center gap-2'>
                        <FaBox className='text-xl' />
                        Tips for writing a great review
                    </h3>
                    <ul className='space-y-2 text-sm text-blue-700'>
                        <li>• Be specific about what you liked or didn't like</li>
                        <li>• Include details about quality, shipping, and value</li>
                        <li>• Add photos to help others see the product</li>
                        <li>• Keep it honest and helpful for other shoppers</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default LeaveAReview;