import React, { useState, useContext, useEffect } from 'react';
import { 
    FaStore, 
    FaEdit,
    FaStar,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaGlobe,
    FaBoxOpen,
    FaDollarSign,
    FaChartLine,
    FaUsers,
    FaImage,
    FaSave,
    FaTimes,
    FaCamera,
    FaCheckCircle,
    FaClock,
    FaExclamationCircle,
    FaEye,
    FaHeart,
    FaShoppingBag,
    FaCalendarAlt
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const SellerMyStore = () => {
    const { user } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);
    const [prices,setPrices] = useState();
    const [orders, setOrders] = useState([]);

    // Store data
    const [storeData, setStoreData] = useState({
        store_name: 'Tech Haven Electronics',
        store_description: 'Your one-stop shop for premium electronics and gadgets. We offer quality products with excellent customer service and competitive prices.',
        store_location: 'Dhaka, Bangladesh',
        phone: '+880 1712-345678',
        email: 'contact@techhaven.com',
        website: 'www.techhaven.com',
        logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
        banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
        business_type: 'Electronics',
        established: '2024-01-15',
        tax_id: 'BIN-123456789',
        return_policy: '7 days return policy',
        shipping_policy: 'Free shipping on orders above $50'
    });
    console.log(user);
    useEffect(() => {
        fetch(`http://localhost:3000/seller/store/${user?.seller_id}`)
            .then(res => res.json())
            .then(data => setStoreData(data))
            .catch(err => console.error('Error fetching store data:', err));
    }, [user]);
    useEffect(() => {
        fetch(`http://localhost:3000/seller/orders/seller_id/${user?.seller_id}`)
            .then(res => res.json())
            .then(data => {
                setOrders(data);
            });
    }, [user]);
    useEffect(() => {
        fetch(`http://localhost:3000/seller/${user?.seller_id}/store/price`)
        .then(res => res.json())
        .then(data => {
            setPrices(data);
        });
    }, [user]);
    // Store statistics
    console.log(storeData)
    const [stats, setStats] = useState({
        total_products: 45,
        total_sales: 128,
        total_revenue: 15420.50,
        total_views: 8456,
        followers: 342,
        rating: 4.8,
        reviews: 89,
        response_rate: 95,
        response_time: '2 hours'
    });
    const [reviews, setReviews] = useState([]);
    useEffect(() => {
        fetch(`http://localhost:3000/store/${user?.seller_id}/reviews`)
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.error('Error fetching reviews:', err));
    }, [user]);
    console.log(reviews);
    // Store performance data
    const recentReviews = [
        { customer: 'John Doe', rating: 5, comment: 'Excellent products and fast delivery!', date: '2 days ago' },
        { customer: 'Jane Smith', rating: 4, comment: 'Good quality, will order again.', date: '5 days ago' },
        { customer: 'Mike Johnson', rating: 5, comment: 'Amazing customer service!', date: '1 week ago' }
    ];

    const topProducts = [
        { name: 'Wireless Headphones Pro', sales: 89, revenue: '$7,991' },
        { name: 'Smart Watch Elite', sales: 67, revenue: '$13,399' },
        { name: 'USB-C Hub 7-in-1', sales: 54, revenue: '$2,160' }
    ];

    useEffect(() => {
        // Simulate fetching store data
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setStoreData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    console.log(user);
    const handleSave = () => {
        fetch(`http://localhost:3000/seller/store/update/${user?.seller_id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(storeData)
        })
        .then(res => res.json())
        .then(data => {
            console.log('Store data updated:', data);
        })
        console.log('Saving store data:', storeData);
        setIsEditing(false);
        // Show success message
    };

    const handleCancel = () => {
        setIsEditing(false);
        // Reset to original data
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500"></div>
            </div>
        );
    }
    const calcAverageRating = () => {
        if (reviews.length === 0) return 0;
        const totalStars = reviews.reduce((sum, review) => sum + review.number_of_star, 0);
        return (totalStars / reviews.length).toFixed(1);
    }
    
    const calculateTotalRevenue = () => {
        return orders.reduce((total, order) => {
            if (order.order_status !== 'delivered') return total;
            const price = prices?.find(p => p.product_id === order.product_id);
            if (!price) return total;
            return total + price.selling_price * order.quantity;
        }, 0);
    };
    return (
        <div className="space-y-6">
            {/* Store Header with Banner */}
            <div className="relative bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl">
                {/* Banner Image */}
                <div className="relative h-48 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 overflow-hidden">
                    <img 
                        src={`http://localhost:3000/uploads/${storeData.banner}`} 
                        alt="Store Banner" 
                        className="w-full h-full object-cover opacity-40"
                    />
                    <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/30 transition-all duration-300">
                        <FaCamera /> Change Banner
                    </button>
                </div>

                {/* Store Info */}
                <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6 -mt-20 relative">
                        {/* Store Logo */}
                        <div className="flex-shrink-0 relative group">
                            <div className="w-32 h-32 rounded-2xl shadow-lg border-4 border-white bg-white overflow-hidden">
                                <img 
                                    src={`http://localhost:3000/uploads/${storeData.logo}`} 
                                    alt="Store Logo" 
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <button className="absolute bottom-2 right-2 bg-emerald-500 text-white p-2 rounded-full hover:bg-emerald-600 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                <FaCamera size={14} />
                            </button>
                        </div>

                        {/* Store Details */}
                        <div className="flex-1 mt-16 md:mt-0">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h1 className="text-3xl font-bold text-white">{storeData.store_name}</h1>
                                    </div>
                                    <p className="text-white/70 mt-10 mb-8 max-w-2xl">
                                        {storeData.description}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                                        <span className="flex items-center gap-2">
                                            <FaMapMarkerAlt className="text-emerald-400" />
                                            {storeData.address}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-blue-400" />
                                            Joined {new Date(storeData.created_at).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <FaStar className="text-yellow-400" />
                                            {calcAverageRating()} ({reviews.length} reviews)
                                        </span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setIsEditing(!isEditing)}
                                    className="bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
                                >
                                    <FaEdit /> Edit Store
                                </button>
                            </div>

                            {/* Stats Quick View
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">Products</p>
                                    <p className="text-white text-xl font-bold">{stats.total_products}</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">Sales</p>
                                    <p className="text-white text-xl font-bold">{stats.total_sales}</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">Revenue</p>
                                    <p className="text-emerald-400 text-xl font-bold">${stats.total_revenue.toLocaleString()}</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">Followers</p>
                                    <p className="text-white text-xl font-bold">{stats.followers}</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">Views</p>
                                    <p className="text-white text-xl font-bold">{stats.total_views.toLocaleString()}</p>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Navigation */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                <div className="flex border-b border-white/10">
                    {[
                        { id: 'overview', label: 'Overview', icon: <FaStore /> },
                        { id: 'details', label: 'Store Details', icon: <FaEdit /> },
                        { id: 'performance', label: 'Performance', icon: <FaChartLine /> },
                        { id: 'reviews', label: 'Reviews', icon: <FaStar /> }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 py-4 px-6 font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                                activeTab === tab.id
                                    ? 'text-emerald-300 border-b-2 border-emerald-500 bg-white/10'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {tab.icon}
                            <span className="hidden md:inline">{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Contact Information */}
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                                        <FaEnvelope className="text-emerald-400" />
                                        Contact Information
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                                            <FaPhone className="text-blue-400" />
                                            <div>
                                                <p className="text-white/50 text-xs">Phone</p>
                                                <p className="text-white font-semibold">{storeData.phone}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                                            <FaEnvelope className="text-purple-400" />
                                            <div>
                                                <p className="text-white/50 text-xs">Email</p>
                                                <p className="text-white font-semibold">{storeData.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                                            <FaGlobe className="text-green-400" />
                                            <div>
                                                <p className="text-white/50 text-xs">Website</p>
                                                <p className="text-white font-semibold">{storeData.website || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Business Information */}
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                                        <FaStore className="text-orange-400" />
                                        Business Information
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <p className="text-white/50 text-xs mb-1">Business Type</p>
                                            <p className="text-white font-semibold">{storeData.business_type || 'N/A'}</p>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <p className="text-white/50 text-xs mb-1">Tax ID / BIN</p>
                                            <p className="text-white font-semibold">{storeData.tax_id || 'N/A'}</p>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            <p className="text-white/50 text-xs mb-1">Return Policy</p>
                                            <p className="text-white font-semibold">{storeData.return_policy || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Store Details Tab (Edit Mode) */}
                    {activeTab === 'details' && (
                        <div className="space-y-6">
                            {isEditing ? (
                                <div className="space-y-4">
                                    <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-lg p-4 mb-6">
                                        <p className="text-emerald-300 text-sm flex items-center gap-2">
                                            <FaEdit /> You are in edit mode. Make your changes and save.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Store Name</label>
                                            <input
                                                type="text"
                                                name="store_name"
                                                value={storeData.store_name}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Business Type</label>
                                            <input
                                                type="text"
                                                name="business_type"
                                                value={storeData.business_type}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Store Description</label>
                                            <textarea
                                                name="store_description"
                                                value={storeData.description}
                                                onChange={handleInputChange}
                                                rows="4"
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Phone</label>
                                            <input
                                                type="text"
                                                name="phone"
                                                value={storeData.phone}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={storeData.email}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Website</label>
                                            <input
                                                type="text"
                                                name="website"
                                                value={storeData.website}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-white/70 text-sm font-semibold mb-2">Location</label>
                                            <input
                                                type="text"
                                                name="store_location"
                                                value={storeData.address}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button
                                            onClick={handleSave}
                                            className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105"
                                        >
                                            <FaSave /> Save Changes
                                        </button>
                                        <button
                                            onClick={handleCancel}
                                            className="flex-1 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
                                        >
                                            <FaTimes /> Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <FaEdit className="text-6xl text-white/20 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-white mb-2">Edit Store Details</h3>
                                    <p className="text-white/60 mb-6">Click the "Edit Store" button to update your store information</p>
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white px-8 py-3 rounded-lg flex items-center gap-2 mx-auto transition-all duration-300 transform hover:scale-105"
                                    >
                                        <FaEdit /> Start Editing
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Performance Tab */}
                    {activeTab === 'performance' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                                <div className=" flex flex-col items-center p-4 bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 rounded-xl border border-emerald-500/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <FaDollarSign className="text-3xl text-emerald-400" />
                                    </div>
                                    <p className="text-white/60 text-sm">Total Revenue</p>
                                    <p className="text-white text-2xl font-bold">৳{calculateTotalRevenue()}</p>
                                </div>
                                <div className=" flex flex-col items-center p-4 bg-gradient-to-br from-blue-500/20 to-blue-700/20 rounded-xl border border-blue-500/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <FaShoppingBag className="text-3xl text-blue-400" />
                                    </div>
                                    <p className="text-white/60 text-sm">Total Sales</p>
                                    <p className="text-white text-2xl font-bold">{orders.length}</p>
                                </div>
                                {/* <div className="p-4 bg-gradient-to-br from-purple-500/20 to-purple-700/20 rounded-xl border border-purple-500/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <FaEye className="text-3xl text-purple-400" />
                                        <span className="text-purple-400 text-xs font-semibold">+15.7%</span>
                                    </div>
                                    <p className="text-white/60 text-sm">Store Views</p>
                                    <p className="text-white text-2xl font-bold">{stats.total_views.toLocaleString()}</p>
                                </div> */}
                                {/* <div className="p-4 bg-gradient-to-br from-pink-500/20 to-pink-700/20 rounded-xl border border-pink-500/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <FaHeart className="text-3xl text-pink-400" />
                                        <span className="text-pink-400 text-xs font-semibold">+6.2%</span>
                                    </div>
                                    <p className="text-white/60 text-sm">Followers</p>
                                    <p className="text-white text-2xl font-bold">{stats.followers}</p>
                                </div> */}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                                {/* <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                        <FaClock className="text-blue-400" />
                                        Response Metrics
                                    </h3>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-white/60 text-sm">Response Rate</span>
                                                <span className="text-emerald-400 font-bold">{stats.response_rate}%</span>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-2">
                                                <div className="bg-gradient-to-r from-emerald-500 to-emerald-700 h-2 rounded-full" style={{ width: `${stats.response_rate}%` }}></div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                            <span className="text-white/60 text-sm">Response Time</span>
                                            <span className="text-white font-bold">{stats.response_time}</span>
                                        </div>
                                    </div>
                                </div> */}

                                <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                        <FaStar className="text-yellow-400" />
                                        Customer Satisfaction
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                            <span className="text-white/60 text-sm">Average Rating</span>
                                            <span className="text-yellow-400 font-bold text-xl flex items-center gap-1">
                                                {calcAverageRating()} <FaStar size={16} />
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                                            <span className="text-white/60 text-sm">Total Reviews</span>
                                            <span className="text-white font-bold">{reviews.length}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Reviews Tab */}
                    {activeTab === 'reviews' && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <FaStar className="text-yellow-400" />
                                    Customer Reviews
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-3xl font-bold">{ calcAverageRating()}</span>
                                    <div>
                                        <div className="flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < Math.floor(calcAverageRating()) ? 'text-yellow-400' : 'text-white/20'} />
                                            ))}
                                        </div>
                                        <p className="text-white/60 text-xs">{reviews.length} reviews</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {reviews.map((review, index) => (
                                    <div 
                                        key={index}
                                        className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="text-white font-semibold">{review.reviewer}</p>
                                                <div className="flex gap-1 mt-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} size={12} className={i < review.number_of_star ? 'text-yellow-400' : 'text-white/20'} />
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="text-white/50 text-xs">{review.date}</span>
                                        </div>
                                        <p className="text-white/70 text-sm">{review.review_description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SellerMyStore;