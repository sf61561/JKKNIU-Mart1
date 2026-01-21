import React, { useState, useEffect } from 'react';
import { 
    FaStar,
    FaRegStar,
    FaStarHalfAlt,
    FaReply,
    FaSearch,
    FaFilter,
    FaChartBar,
    FaCheckCircle,
    FaClock,
    FaExclamationCircle,
    FaThumbsUp,
    FaThumbsDown,
    FaImage,
    FaEye,
    FaBox,
    FaUser,
    FaCalendarAlt,
    FaTrophy,
    FaArrowUp,
    FaSort,
    FaTimes,
    FaPaperPlane,
    FaChevronDown,
    FaChevronUp
} from 'react-icons/fa';

const SellerReviews = () => {
    const [loading, setLoading] = useState(true);
    const [reviews, setReviews] = useState([]);
    const [filterRating, setFilterRating] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('recent');
    const [selectedReview, setSelectedReview] = useState(null);
    const [replyText, setReplyText] = useState({});
    const [showFilters, setShowFilters] = useState(false);
    const [expandedReviews, setExpandedReviews] = useState({});

    useEffect(() => {
        loadReviews();
    }, []);

    const loadReviews = () => {
        setLoading(true);
        setTimeout(() => {
            setReviews([
                {
                    id: 1,
                    customer: { name: 'John Mitchell', avatar: 'https://ui-avatars.com/api/?name=John+Mitchell&background=10b981&color=fff', verified: true },
                    product: { name: 'Wireless Headphones Pro', id: 'PRD-001', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200' },
                    rating: 5,
                    title: 'Absolutely Amazing Sound Quality!',
                    comment: 'These headphones exceeded my expectations. The noise cancellation is superb, battery life is excellent, and the sound quality is crystal clear. Best purchase I\'ve made this year!',
                    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400'],
                    date: '2025-01-12',
                    helpful: 24,
                    replied: true,
                    sellerReply: {
                        text: 'Thank you so much for your wonderful review! We\'re thrilled that you\'re enjoying the headphones. Your satisfaction is our priority!',
                        date: '2025-01-13'
                    }
                },
                {
                    id: 2,
                    customer: { name: 'Sarah Williams', avatar: 'https://ui-avatars.com/api/?name=Sarah+Williams&background=3b82f6&color=fff', verified: true },
                    product: { name: 'Smart Watch Elite Series', id: 'PRD-002', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200' },
                    rating: 4,
                    title: 'Great watch, minor issues',
                    comment: 'The watch is fantastic overall. Love the features and design. Only complaint is the battery drains faster than expected when using GPS. Otherwise, highly recommend!',
                    images: [],
                    date: '2025-01-11',
                    helpful: 18,
                    replied: false,
                    sellerReply: null
                },
                {
                    id: 3,
                    customer: { name: 'Michael Chen', avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=8b5cf6&color=fff', verified: false },
                    product: { name: 'USB-C Hub 7-in-1', id: 'PRD-003', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=200' },
                    rating: 5,
                    title: 'Perfect for my setup!',
                    comment: 'This hub has all the ports I need. Works flawlessly with my MacBook. Fast data transfer and stable connection.',
                    images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'],
                    date: '2025-01-10',
                    helpful: 15,
                    replied: true,
                    sellerReply: {
                        text: 'We\'re so glad it\'s working perfectly for you! Thank you for choosing our product!',
                        date: '2025-01-10'
                    }
                },
                {
                    id: 4,
                    customer: { name: 'Emily Rodriguez', avatar: 'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=ec4899&color=fff', verified: true },
                    product: { name: 'Bluetooth Speaker Portable', id: 'PRD-004', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200' },
                    rating: 3,
                    title: 'Average quality',
                    comment: 'Sound is decent but not as powerful as I hoped. Good for casual listening but lacks bass. Build quality feels a bit cheap.',
                    images: [],
                    date: '2025-01-09',
                    helpful: 8,
                    replied: false,
                    sellerReply: null
                },
                {
                    id: 5,
                    customer: { name: 'David Thompson', avatar: 'https://ui-avatars.com/api/?name=David+Thompson&background=f59e0b&color=fff', verified: true },
                    product: { name: 'Laptop Stand Aluminum', id: 'PRD-005', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200' },
                    rating: 5,
                    title: 'Sturdy and well-designed',
                    comment: 'Excellent build quality. Very stable and adjustable. Has improved my posture significantly. Worth every penny!',
                    images: [],
                    date: '2025-01-08',
                    helpful: 22,
                    replied: true,
                    sellerReply: {
                        text: 'Thank you for the positive feedback! We\'re happy it\'s helping with your posture. Stay healthy!',
                        date: '2025-01-08'
                    }
                },
                {
                    id: 6,
                    customer: { name: 'Lisa Anderson', avatar: 'https://ui-avatars.com/api/?name=Lisa+Anderson&background=06b6d4&color=fff', verified: true },
                    product: { name: 'Wireless Headphones Pro', id: 'PRD-001', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200' },
                    rating: 2,
                    title: 'Disappointed with comfort',
                    comment: 'Sound quality is good but they hurt my ears after 30 minutes. Not suitable for long listening sessions. Had to return them.',
                    images: [],
                    date: '2025-01-07',
                    helpful: 12,
                    replied: false,
                    sellerReply: null
                },
                {
                    id: 7,
                    customer: { name: 'Robert Kim', avatar: 'https://ui-avatars.com/api/?name=Robert+Kim&background=14b8a6&color=fff', verified: false },
                    product: { name: 'Smart Watch Elite Series', id: 'PRD-002', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200' },
                    rating: 5,
                    title: 'Best smartwatch in this price range',
                    comment: 'Feature-packed and reliable. Fitness tracking is accurate. Love the customizable watch faces. Highly recommended!',
                    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
                    date: '2025-01-06',
                    helpful: 31,
                    replied: true,
                    sellerReply: {
                        text: 'Thank you for the amazing review! We\'re glad you\'re enjoying all the features!',
                        date: '2025-01-06'
                    }
                },
                {
                    id: 8,
                    customer: { name: 'Amanda Foster', avatar: 'https://ui-avatars.com/api/?name=Amanda+Foster&background=a855f7&color=fff', verified: true },
                    product: { name: 'USB-C Hub 7-in-1', id: 'PRD-003', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=200' },
                    rating: 4,
                    title: 'Good value for money',
                    comment: 'Works well with my devices. Sometimes gets a bit warm during heavy use but nothing concerning. Overall satisfied.',
                    images: [],
                    date: '2025-01-05',
                    helpful: 9,
                    replied: false,
                    sellerReply: null
                }
            ]);
            setLoading(false);
        }, 1000);
    };

    // Calculate statistics
    const stats = {
        totalReviews: reviews.length,
        averageRating: (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1),
        responseRate: Math.round((reviews.filter(r => r.replied).length / reviews.length) * 100),
        pendingReplies: reviews.filter(r => !r.replied).length
    };

    const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
        rating,
        count: reviews.filter(r => r.rating === rating).length,
        percentage: Math.round((reviews.filter(r => r.rating === rating).length / reviews.length) * 100)
    }));

    // Filter and sort reviews
    const filteredReviews = reviews
        .filter(review => {
            if (filterRating !== 'all' && review.rating !== parseInt(filterRating)) return false;
            if (filterStatus === 'replied' && !review.replied) return false;
            if (filterStatus === 'pending' && review.replied) return false;
            if (searchQuery && !review.comment.toLowerCase().includes(searchQuery.toLowerCase()) && 
                !review.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                !review.product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'recent') return new Date(b.date) - new Date(a.date);
            if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
            if (sortBy === 'highest') return b.rating - a.rating;
            if (sortBy === 'lowest') return a.rating - b.rating;
            if (sortBy === 'helpful') return b.helpful - a.helpful;
            return 0;
        });

    const renderStars = (rating, size = 'text-base') => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<FaStar key={i} className={`text-yellow-400 ${size}`} />);
            } else if (i - 0.5 === rating) {
                stars.push(<FaStarHalfAlt key={i} className={`text-yellow-400 ${size}`} />);
            } else {
                stars.push(<FaRegStar key={i} className={`text-white/30 ${size}`} />);
            }
        }
        return stars;
    };

    const handleReply = (reviewId) => {
        const reply = replyText[reviewId];
        if (!reply || reply.trim() === '') return;

        setReviews(reviews.map(review => {
            if (review.id === reviewId) {
                return {
                    ...review,
                    replied: true,
                    sellerReply: {
                        text: reply,
                        date: new Date().toISOString().split('T')[0]
                    }
                };
            }
            return review;
        }));

        setReplyText({ ...replyText, [reviewId]: '' });
        setExpandedReviews({ ...expandedReviews, [reviewId]: false });
    };

    const toggleExpand = (reviewId) => {
        setExpandedReviews({
            ...expandedReviews,
            [reviewId]: !expandedReviews[reviewId]
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaStar className="text-yellow-400" />
                        Customer Reviews
                    </h1>
                    <p className="text-white/70">Manage and respond to customer feedback</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setShowFilters(!showFilters)}
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20"
                    >
                        <FaFilter className="mr-2" />
                        Filters
                        {showFilters ? <FaChevronUp className="ml-2" /> : <FaChevronDown className="ml-2" />}
                    </button>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-emerald-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaChartBar />
                            </div>
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/20 text-green-300">
                                <FaArrowUp size={12} />
                                <span className="text-xs font-bold">+15%</span>
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.totalReviews}</h3>
                        <p className="text-white/60 text-sm">Total Reviews</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-yellow-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaStar />
                            </div>
                            <div className="flex items-center gap-1">
                                {renderStars(parseFloat(stats.averageRating), 'text-xs')}
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.averageRating}</h3>
                        <p className="text-white/60 text-sm">Average Rating</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaCheckCircle />
                            </div>
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-500/20 text-blue-300">
                                <span className="text-xs font-bold">{stats.responseRate}%</span>
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{reviews.filter(r => r.replied).length}</h3>
                        <p className="text-white/60 text-sm">Replies Sent</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaClock />
                            </div>
                            {stats.pendingReplies > 0 && (
                                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-500/20 text-red-300">
                                    <FaExclamationCircle size={12} />
                                    <span className="text-xs font-bold">Action Needed</span>
                                </div>
                            )}
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.pendingReplies}</h3>
                        <p className="text-white/60 text-sm">Pending Replies</p>
                    </div>
                </div>
            </div>

            {/* Rating Distribution */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <FaTrophy className="text-yellow-400" />
                    Rating Distribution
                </h2>
                <div className="space-y-4">
                    {ratingDistribution.map((dist) => (
                        <div key={dist.rating} className="flex items-center gap-4">
                            <div className="flex items-center gap-1 w-24">
                                {renderStars(dist.rating, 'text-sm')}
                            </div>
                            <div className="flex-1">
                                <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                                    <div 
                                        className="h-full bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-full transition-all duration-500"
                                        style={{ width: `${dist.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="w-20 text-right">
                                <span className="text-white font-semibold">{dist.count}</span>
                                <span className="text-white/60 text-sm ml-1">({dist.percentage}%)</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Filter by Rating</label>
                            <select
                                value={filterRating}
                                onChange={(e) => setFilterRating(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all" className="bg-gray-800">All Ratings</option>
                                <option value="5" className="bg-gray-800">5 Stars</option>
                                <option value="4" className="bg-gray-800">4 Stars</option>
                                <option value="3" className="bg-gray-800">3 Stars</option>
                                <option value="2" className="bg-gray-800">2 Stars</option>
                                <option value="1" className="bg-gray-800">1 Star</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Filter by Status</label>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all" className="bg-gray-800">All Status</option>
                                <option value="replied" className="bg-gray-800">Replied</option>
                                <option value="pending" className="bg-gray-800">Pending Reply</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="recent" className="bg-gray-800">Most Recent</option>
                                <option value="oldest" className="bg-gray-800">Oldest First</option>
                                <option value="highest" className="bg-gray-800">Highest Rating</option>
                                <option value="lowest" className="bg-gray-800">Lowest Rating</option>
                                <option value="helpful" className="bg-gray-800">Most Helpful</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {/* Search Bar */}
            <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                    type="text"
                    placeholder="Search reviews by customer, product, or comment..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {filteredReviews.length === 0 ? (
                    <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-12 text-center">
                        <FaStar className="text-6xl text-white/20 mx-auto mb-4" />
                        <p className="text-white/60 text-lg">No reviews found matching your filters</p>
                    </div>
                ) : (
                    filteredReviews.map((review) => (
                        <div 
                            key={review.id}
                            className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Review Header */}
                            <div className="flex items-start gap-4 mb-4">
                                <img 
                                    src={review.customer.avatar} 
                                    alt={review.customer.name}
                                    className="w-12 h-12 rounded-full border-2 border-white/20"
                                />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="text-white font-bold">{review.customer.name}</h3>
                                        {review.customer.verified && (
                                            <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-500/20 rounded-full">
                                                <FaCheckCircle className="text-blue-400 text-xs" />
                                                <span className="text-blue-300 text-xs font-semibold">Verified</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-white/60">
                                        <span className="flex items-center gap-1">
                                            <FaCalendarAlt size={12} />
                                            {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaBox size={12} />
                                            {review.product.name}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {!review.replied && (
                                        <span className="px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-bold rounded-full flex items-center gap-1">
                                            <FaClock size={10} />
                                            Needs Reply
                                        </span>
                                    )}
                                    {review.replied && (
                                        <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs font-bold rounded-full flex items-center gap-1">
                                            <FaCheckCircle size={10} />
                                            Replied
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex items-center gap-1">
                                    {renderStars(review.rating)}
                                </div>
                                <span className="text-white font-bold">{review.rating}.0</span>
                            </div>

                            {/* Review Title */}
                            {review.title && (
                                <h4 className="text-white font-bold text-lg mb-2">{review.title}</h4>
                            )}

                            {/* Review Comment */}
                            <p className="text-white/80 mb-4 leading-relaxed">{review.comment}</p>

                            {/* Review Images */}
                            {review.images && review.images.length > 0 && (
                                <div className="flex gap-2 mb-4">
                                    {review.images.map((img, idx) => (
                                        <img 
                                            key={idx}
                                            src={img} 
                                            alt={`Review ${idx + 1}`}
                                            className="w-24 h-24 object-cover rounded-lg border border-white/20 cursor-pointer hover:scale-105 transition-transform"
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Helpful Count */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                <div className="flex items-center gap-4">
                                    <span className="text-white/60 text-sm flex items-center gap-2">
                                        <FaThumbsUp className="text-emerald-400" />
                                        {review.helpful} found this helpful
                                    </span>
                                </div>
                                <button 
                                    onClick={() => toggleExpand(review.id)}
                                    className="btn btn-sm bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white border-none"
                                >
                                    <FaReply className="mr-2" />
                                    {review.replied ? 'View Reply' : 'Reply'}
                                </button>
                            </div>

                            {/* Seller Reply Section */}
                            {expandedReviews[review.id] && (
                                <div className="mt-4 pt-4 border-t border-white/10">
                                    {review.replied ? (
                                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                                                    <FaReply />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="text-emerald-300 font-bold">Seller Response</span>
                                                        <span className="text-white/50 text-xs">
                                                            {new Date(review.sellerReply.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                        </span>
                                                    </div>
                                                    <p className="text-white/90">{review.sellerReply.text}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <label className="text-white font-semibold block">Write your reply</label>
                                            <textarea
                                                value={replyText[review.id] || ''}
                                                onChange={(e) => setReplyText({ ...replyText, [review.id]: e.target.value })}
                                                placeholder="Thank the customer or address their concerns..."
                                                rows="4"
                                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                                            />
                                            <div className="flex gap-2 justify-end">
                                                <button 
                                                    onClick={() => toggleExpand(review.id)}
                                                    className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/20"
                                                >
                                                    <FaTimes className="mr-2" />
                                                    Cancel
                                                </button>
                                                <button 
                                                    onClick={() => handleReply(review.id)}
                                                    disabled={!replyText[review.id] || replyText[review.id].trim() === ''}
                                                    className="btn btn-sm bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white border-none disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    <FaPaperPlane className="mr-2" />
                                                    Send Reply
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Summary Stats */}
            {filteredReviews.length > 0 && (
                <div className="text-center text-white/60">
                    Showing {filteredReviews.length} of {reviews.length} reviews
                </div>
            )}
        </div>
    );
};

export default SellerReviews;