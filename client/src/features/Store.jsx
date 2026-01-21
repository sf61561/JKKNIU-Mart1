import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JustForYouCard from './JustForYouCard';

const Store = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [store, setStore] = useState(null);
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('products');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Fetch store data using the id
        fetch(`http://localhost:3000/store/${id}`)
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setStore(data);
                setLoading(false);
                setProducts(data.products || []);
            })
            .catch(error => {
                console.error('Error fetching store:', error);
                setLoading(false);
            });
    }, [id]);

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    const handleChatWithStore = () => {
        alert('Chat feature coming soon!');
    };

    const filteredProducts = products.filter(product =>
        product.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
            </div>
        );
    }

    if (!store) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Store not found</h2>
                    <p className="text-gray-600">The store you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen ">
            {/* Store Banner */}
            <div className="relative h-64 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-8 left-0 right-0 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                        Welcome to Our Store
                    </h1>
                </div>
            </div>

            {/* Store Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Store Logo */}
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-2xl shadow-lg border-4 border-white bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                <img src={store.logo || 'https://via.placeholder.com/150'} alt={`${store.store_name} Logo`} className="w-full h-full object-contain rounded-2xl" />
                            </div>
                        </div>

                        {/* Store Info */}
                        <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h1 className="text-3xl font-bold text-gray-900">{store.store_name}</h1>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                            ✓ Verified
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-3">
                                        {store.store_description || 'Quality products with excellent customer service'}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                                        <span className="flex items-center gap-1">
                                            ⭐ {store.store_rating || '4.8'} ({store.total_reviews || '0'} reviews)
                                        </span>
                                        <span>•</span>
                                        <span>{store.total_products || products.length} Products</span>
                                        <span>•</span>
                                        <span>📍 {store.store_location || 'Bangladesh'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
                                    <p className="text-xs text-gray-600 mb-1">Products</p>
                                    <p className="text-xl font-bold text-blue-600">
                                        {store.total_products || products.length}
                                    </p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3">
                                    <p className="text-xs text-gray-600 mb-1">Response Rate</p>
                                    <p className="text-xl font-bold text-green-600">
                                        {store.response_rate || '95%'}
                                    </p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3">
                                    <p className="text-xs text-gray-600 mb-1">Response Time</p>
                                    <p className="text-xl font-bold text-purple-600">
                                        {store.response_time || 'Within hours'}
                                    </p>
                                </div>
                                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3">
                                    <p className="text-xs text-gray-600 mb-1">Rating</p>
                                    <p className="text-xl font-bold text-orange-600">
                                        {store.store_rating || '4.8'} ⭐
                                    </p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3">
                                <button 
                                    onClick={handleChatWithStore}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition duration-300 flex items-center gap-2 shadow-md hover:shadow-lg"
                                >
                                    💬 Chat Now
                                </button>
                                <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg">
                                    ⭐ Follow Store
                                </button>
                                <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg">
                                    🔔 Get Updates
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs and Content */}
                <div className="mt-8 mb-8">
                    {/* Tab Navigation */}
                    <div className=" rounded-t-2xl shadow-lg">
                        <div className="flex border-b border-gray-200">
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                                    activeTab === 'products'
                                        ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 rounded-2xl'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-50 rounded-2xl'
                                }`}
                            >
                                Products ({products.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('about')}
                                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                                    activeTab === 'about'
                                        ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 rounded-2xl'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-50 rounded-2xl'
                                }`}
                            >
                                About Store
                            </button>
                            <button
                                onClick={() => setActiveTab('reviews')}
                                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                                    activeTab === 'reviews'
                                        ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 rounded-2xl'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-50 rounded-2xl'
                                }`}
                            >
                                Reviews ({store.total_reviews || 0})
                            </button>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="rounded-b-2xl shadow-lg p-6">
                        {activeTab === 'products' && (
                            <div>
                                {/* Search Bar */}
                                <div className="mb-6">
                                    <input
                                        type="text"
                                        placeholder="🔍 Search products in this store..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                                    />
                                </div>

                                {/* Products Grid */}
                                {filteredProducts.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                        {filteredProducts.map((product) => (
                                            console.log(product),
                                            <div
                                                key={product.id}
                                                onClick={() => handleProductClick(product.id)}
                                                className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl"
                                            >
                                                <JustForYouCard product={product} />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-16">
                                        <div className="text-6xl mb-4">🔍</div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                            {products.length === 0 ? 'No products available' : 'No products found'}
                                        </h3>
                                        <p className="text-gray-600">
                                            {products.length === 0 
                                                ? 'This store has not added any products yet' 
                                                : 'Try adjusting your search terms'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'about' && (
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-4">About {store.store_name}</h2>
                                <p className="text-white mb-6 leading-relaxed">
                                    {store.store_description || `Welcome to ${store.store_name}! We are dedicated to providing high-quality products to our valued customers. With a commitment to excellence, we pride ourselves on excellent customer service and authentic products.`}
                                </p>
                                <div className="grid md:grid-cols-2 gap-6 mt-6">
                                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                                            🎯 Our Mission
                                        </h3>
                                        <p className="text-gray-700 leading-relaxed">
                                            To provide customers with genuine products at competitive prices while
                                            maintaining the highest standards of service and reliability.
                                        </p>
                                    </div>
                                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                                            ✨ Why Choose Us
                                        </h3>
                                        <ul className="text-gray-700 space-y-2">
                                            <li className="flex items-center gap-2">
                                                <span className="text-green-600">✓</span> 100% Authentic Products
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="text-green-600">✓</span> Fast & Reliable Shipping
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="text-green-600">✓</span> Excellent Customer Support
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="text-green-600">✓</span> Easy Returns & Refunds
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                
                                {/* Contact Info */}
                                <div className="mt-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                                        📞 Contact Information
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                                        <div>
                                            <p className="font-semibold mb-1">Location:</p>
                                            <p>{store.store_location || 'Bangladesh'}</p>
                                        </div>
                                        <div>
                                            <p className="font-semibold mb-1">Response Time:</p>
                                            <p>{store.response_time || 'Within hours'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div>
                                <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                                    <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
                                    <div className="flex items-center gap-3">
                                        <span className="text-5xl font-bold text-gray-900">{store.store_rating || '4.8'}</span>
                                        <div>
                                            <div className="flex text-yellow-400 text-xl">
                                                ★★★★★
                                            </div>
                                            <p className="text-sm text-gray-600">
                                                {store.total_reviews || 0} reviews
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Sample Reviews */}
                                <div className="space-y-4">
                                    {store.total_reviews > 0 ? (
                                        [1, 2, 3].map((i) => (
                                            <div key={i} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                                <div className="flex items-start gap-4">
                                                    <img
                                                        src={`https://ui-avatars.com/api/?name=Customer+${i}&background=random&color=fff`}
                                                        alt="User"
                                                        className="w-12 h-12 rounded-full shadow-md"
                                                    />
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-semibold text-gray-900">Customer {i}</h4>
                                                            <span className="text-sm text-gray-500">{i} days ago</span>
                                                        </div>
                                                        <div className="flex text-yellow-400 mb-3 text-sm">
                                                            ★★★★★
                                                        </div>
                                                        <p className="text-gray-700 leading-relaxed">
                                                            Great store with excellent products and fast shipping. The quality exceeded my expectations. Highly recommended!
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="text-6xl mb-4">💬</div>
                                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews yet</h3>
                                            <p className="text-gray-600">Be the first to review this store!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Store;