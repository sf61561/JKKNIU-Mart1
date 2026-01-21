import React, { useState, useEffect, useContext } from 'react';
import { 
    FaBoxOpen, 
    FaSearch, 
    FaPlus,
    FaEdit,
    FaTrash,
    FaEye,
    FaStar,
    FaTag,
    FaExclamationTriangle,
    FaCheckCircle,
    FaTimesCircle,
    FaFilter,
    FaDownload,
    FaDollarSign,
    FaWarehouse,
    FaSortUp,
    FaSortDown,
    FaSort,
    FaShoppingCart,
    FaTh,
    FaList,
    FaChartLine,
    FaCopy,
    FaPause,
    FaPlay
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const SellerProducts = () => {
    const {user} = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterStock, setFilterStock] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Beauty & Personal Care', 'Sports & Outdoors', 'Books', 'Toys & Games'];
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`http://localhost:3000/seller/${user?.seller_id}/store/inventory`)
                const data = await response.json();
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        if (user?.seller_id) {
            fetchStats();
        }
    }, [user?.seller_id]);
    

    useEffect(() => {
        let result = products;

        if (searchTerm) {
            result = result.filter(product => 
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterCategory !== 'all') {
            result = result.filter(product => product.category === filterCategory);
        }

        if (filterStock !== 'all') {
            result = result.filter(product => product.status === filterStock);
        }

        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'price' || sortBy === 'stock' || sortBy === 'sold' || sortBy === 'id') {
                aVal = parseFloat(aVal);
                bVal = parseFloat(bVal);
            }
            
            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        setFilteredProducts(result);
        setCurrentPage(1);
    }, [searchTerm, filterCategory, filterStock, sortBy, sortOrder, products]);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const getStockBadge = (status) => {
        const statusStyles = {
            in_stock: 'bg-green-500/20 text-green-300 border-green-500/50',
            low_stock: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            out_of_stock: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStockIcon = (status) => {
        switch(status) {
            case 'in_stock': return <FaCheckCircle className="text-green-400" />;
            case 'low_stock': return <FaExclamationTriangle className="text-yellow-400" />;
            case 'out_of_stock': return <FaTimesCircle className="text-red-400" />;
            default: return null;
        }
    };

    const getStockLabel = (status) => {
        return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    const getSortIcon = (field) => {
        if (sortBy !== field) return <FaSort className="text-white/30" />;
        return sortOrder === 'asc' ? <FaSortUp className="text-emerald-400" /> : <FaSortDown className="text-emerald-400" />;
    };

    const handleViewProduct = (product) => {
        setSelectedProduct(product);
        setShowModal(true);
    };

    const handleToggleActive = (productId) => {
        setProducts(prev => prev.map(p => 
            p.id === productId ? { ...p, active: !p.active } : p
        ));
    };
    const stats = {
        total: products.length,
        active: products.filter(p => p.status === 'active').length,
        inStock: products.filter(p => p.stock > 10).length,
        lowStock: products.filter(p => p.stock < 10).length,
        outOfStock: products.filter(p => p.stock === 0).length,
        totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
        totalSold: products.reduce((sum, p) => sum + p.quantity, 0),
        totalRevenue: products.reduce((sum, p) => sum + (p.price * p.sold), 0)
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
                        <FaBoxOpen className="text-emerald-400" />
                        My Products
                    </h1>
                    <p className="text-white/70">Manage your product inventory and listings</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Products', value: stats.total, icon: <FaBoxOpen />, gradient: 'from-emerald-500 to-emerald-700' },
                    { label: 'Active', value: stats.active, icon: <FaPlay />, gradient: 'from-blue-500 to-blue-700' },
                    { label: 'In Stock', value: stats.inStock, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Low Stock', value: stats.lowStock, icon: <FaExclamationTriangle />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Out of Stock', value: stats.outOfStock, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Inventory Value', value: `৳${stats.totalValue.toLocaleString()}`, icon: <FaWarehouse />, gradient: 'from-orange-500 to-orange-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">{stat.value}</h3>
                        <p className="text-white/60 text-xs">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Filters and Search */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search products by name or category..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div>
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat} value={cat} className="bg-gray-800">{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Stock Filter */}
                    <div>
                        <select
                            value={filterStock}
                            onChange={(e) => setFilterStock(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Stock Status</option>
                            <option value="in_stock" className="bg-gray-800">In Stock</option>
                            <option value="low_stock" className="bg-gray-800">Low Stock</option>
                            <option value="out_of_stock" className="bg-gray-800">Out of Stock</option>
                        </select>
                    </div>
                </div>

                {/* Action Bar */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex gap-2">
                        
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                        >
                            <FaTh />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                        >
                            <FaList />
                        </button>
                    </div>
                </div>
            </div>

            {/* Products Display */}
            {viewMode === 'grid' ? (
                // Grid View
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {currentProducts.map((product) => (
                        <div 
                            key={product.id}
                            className={`group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer`}
                        >
                            {/* Product Image */}
                            <div className="relative overflow-hidden h-48 bg-white/10">
                                <img 
                                    src={product.image} 
                                    alt={product.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {product.stock <= 10 && product.stock > 0 && (
                                    <div className="absolute top-3 left-3 bg-yellow-500/90 text-white px-2 py-1 rounded-lg text-xs font-bold backdrop-blur-sm">
                                        Only {product.stock} left!
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <span className="text-xs text-emerald-400 font-semibold">{product.category}</span>
                                    
                                </div>
                                <h3 className="text-white font-bold mb-2 line-clamp-2 group-hover:text-emerald-300 transition-colors duration-300">
                                    {product.title}
                                </h3>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-2xl font-bold text-white">${product.price}</span>
                                    <span className="text-xs text-white/60">Stock: {product.stock}</span>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleViewProduct(product)}
                                        className="flex-1 py-2 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1"
                                    >
                                        <FaEye size={12} /> View
                                    </button>
                                    <button className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300">
                                        <FaEdit size={14} />
                                    </button>
                                    <button className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300">
                                        <FaTrash size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // List View
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-white/10 border-b border-white/20">
                                <tr>
                                    <th className="px-6 py-4 text-left text-white font-semibold">Image</th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('title')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                            Product {getSortIcon('title')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('category')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                            Category {getSortIcon('category')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('price')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                            Price {getSortIcon('price')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('stock')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                            Stock {getSortIcon('stock')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('sold')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                            Sold {getSortIcon('sold')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left text-white font-semibold">Rating</th>
                                    <th className="px-6 py-4 text-left text-white font-semibold">Status</th>
                                    <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentProducts.map((product) => (
                                    <tr 
                                        key={product.id}
                                        className={`border-b border-white/10 hover:bg-white/5 transition-all duration-300 group `}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="relative">
                                                <img src={product.image} alt={product.title} className="w-16 h-16 object-cover rounded-lg shadow-lg" />
                                                {!product.active && (
                                                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                                                        <FaPause className="text-white text-xl" />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-white font-semibold group-hover:text-emerald-300 transition-colors duration-300">
                                                {product.title}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-white/70 text-sm">{product.category}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-white font-bold">${product.price}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-white ${product.stock <= 10 ? 'text-yellow-400 font-bold' : ''}`}>{product.stock}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-white">{product.sold}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <FaStar className="text-yellow-400" size={14} />
                                                <span className="text-white">{product.rating}</span>
                                                <span className="text-white/50 text-xs">({product.reviews})</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getStockBadge(product.status)}`}>
                                                {getStockIcon(product.status)}
                                                {getStockLabel(product.status)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button 
                                                    onClick={() => handleViewProduct(product)}
                                                    className="p-2 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                    title="View Product"
                                                >
                                                    <FaEye />
                                                </button>
                                                <button className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300 hover:scale-110" title="Edit Product">
                                                    <FaEdit />
                                                </button>
                                                <button 
                                                    onClick={() => handleToggleActive(product.id)}
                                                    className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${product.active ? 'bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-300' : 'bg-green-500/20 hover:bg-green-500/40 text-green-300'}`}
                                                    title={product.active ? 'Pause Listing' : 'Activate Listing'}
                                                >
                                                    {product.active ? <FaPause /> : <FaPlay />}
                                                </button>
                                                <button className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110" title="Delete Product">
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                        <p className="text-white/70 text-sm">
                            Showing {indexOfFirstProduct + 1} to {Math.min(indexOfLastProduct, filteredProducts.length)} of {filteredProducts.length} products
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            {[...Array(totalPages)].map((_, index) => (
                                <button
                                    key={index + 1}
                                    onClick={() => setCurrentPage(index + 1)}
                                    className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                        currentPage === index + 1
                                            ? 'bg-gradient-to-r from-emerald-500 to-emerald-700 text-white'
                                            : 'bg-white/10 hover:bg-white/20 text-white'
                                    }`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Product Detail Modal */}
            {showModal && selectedProduct && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl max-w-2xl w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-start justify-between mb-4">
                            <h2 className="text-2xl font-bold text-white">Product Details</h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white transition-colors">
                                <FaTimesCircle size={24} />
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-64 object-cover rounded-xl" />
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-white">{selectedProduct.title}</h3>
                                <p className="text-emerald-400 text-sm">{selectedProduct.category}</p>
                                <div className="flex items-center gap-2">
                                    <FaStar className="text-yellow-400" />
                                    <span className="text-white">{selectedProduct.rating}</span>
                                    <span className="text-white/60">({selectedProduct.reviews} reviews)</span>
                                </div>
                                <div className="pt-3 border-t border-white/20">
                                    <p className="text-white/60 text-sm mb-1">Price</p>
                                    <p className="text-3xl font-bold text-white">${selectedProduct.price}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3 pt-3">
                                    <div>
                                        <p className="text-white/60 text-sm mb-1">Stock</p>
                                        <p className="text-white font-bold">{selectedProduct.stock}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/60 text-sm mb-1">Sold</p>
                                        <p className="text-white font-bold">{selectedProduct.sold}</p>
                                    </div>
                                </div>
                                <div className="pt-3">
                                    <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold border ${getStockBadge(selectedProduct.status)}`}>
                                        {getStockIcon(selectedProduct.status)}
                                        {getStockLabel(selectedProduct.status)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SellerProducts;