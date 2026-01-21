import React, { useState, useEffect } from 'react';
import { 
    FaBoxOpen, 
    FaSearch, 
    FaPlus,
    FaEdit,
    FaTrash,
    FaEye,
    FaStar,
    FaTag,
    FaLayerGroup,
    FaExclamationTriangle,
    FaCheckCircle,
    FaTimesCircle,
    FaFilter,
    FaDownload,
    FaImage,
    FaDollarSign,
    FaWarehouse,
    FaSortUp,
    FaSortDown,
    FaSort,
    FaShoppingCart,
    FaTh,
    FaList,
    FaChartLine
} from 'react-icons/fa';

const AdminProducts = () => {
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
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    // Mock categories
    const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Beauty & Personal Care', 'Sports & Outdoors', 'Books', 'Toys & Games'];

    // Fetch products
    useEffect(() => {
        setTimeout(() => {
            const mockProducts = [
                { id: 1, title: 'Wireless Bluetooth Headphones', category: 'Electronics', price: 49.99, stock: 156, sold: 234, rating: 4.5, reviews: 89, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', status: 'in_stock' },
                { id: 2, title: 'Smart Watch Pro Series 5', category: 'Electronics', price: 199.99, stock: 89, sold: 189, rating: 4.8, reviews: 156, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', status: 'in_stock' },
                { id: 3, title: 'Cotton T-Shirt Premium', category: 'Fashion', price: 24.99, stock: 234, sold: 456, rating: 4.3, reviews: 234, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', status: 'in_stock' },
                { id: 4, title: 'Running Shoes Ultra Comfort', category: 'Sports & Outdoors', price: 79.99, stock: 12, sold: 178, rating: 4.7, reviews: 145, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', status: 'low_stock' },
                { id: 5, title: 'Ergonomic Office Chair', category: 'Home & Kitchen', price: 299.99, stock: 0, sold: 67, rating: 4.6, reviews: 78, image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400', status: 'out_of_stock' },
                { id: 6, title: 'Stainless Steel Water Bottle', category: 'Sports & Outdoors', price: 19.99, stock: 345, sold: 567, rating: 4.4, reviews: 234, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', status: 'in_stock' },
                { id: 7, title: 'LED Desk Lamp Modern', category: 'Home & Kitchen', price: 34.99, stock: 8, sold: 123, rating: 4.2, reviews: 67, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', status: 'low_stock' },
                { id: 8, title: 'Wireless Gaming Mouse', category: 'Electronics', price: 59.99, stock: 167, sold: 289, rating: 4.9, reviews: 312, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', status: 'in_stock' },
                { id: 9, title: 'Yoga Mat Premium Quality', category: 'Sports & Outdoors', price: 29.99, stock: 198, sold: 445, rating: 4.6, reviews: 189, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', status: 'in_stock' },
                { id: 10, title: 'Face Cream Anti-Aging', category: 'Beauty & Personal Care', price: 44.99, stock: 0, sold: 234, rating: 4.8, reviews: 456, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400', status: 'out_of_stock' },
                { id: 11, title: 'Bluetooth Speaker Portable', category: 'Electronics', price: 39.99, stock: 223, sold: 378, rating: 4.5, reviews: 267, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', status: 'in_stock' },
                { id: 12, title: 'Backpack Laptop Travel', category: 'Fashion', price: 54.99, stock: 145, sold: 312, rating: 4.7, reviews: 198, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', status: 'in_stock' },
            ];
            setProducts(mockProducts);
            setFilteredProducts(mockProducts);
            setLoading(false);
        }, 1000);
    }, []);

    // Filter and search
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

    // Pagination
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
        return sortOrder === 'asc' ? <FaSortUp className="text-blue-400" /> : <FaSortDown className="text-blue-400" />;
    };

    const handleViewProduct = (product) => {
        setSelectedProduct(product);
        setShowModal(true);
    };

    const stats = {
        total: products.length,
        inStock: products.filter(p => p.status === 'in_stock').length,
        lowStock: products.filter(p => p.status === 'low_stock').length,
        outOfStock: products.filter(p => p.status === 'out_of_stock').length,
        totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
        totalSold: products.reduce((sum, p) => sum + p.sold, 0)
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaBoxOpen className="text-purple-400" />
                        Product Management
                    </h1>
                    <p className="text-white/70">Manage your product inventory and catalog</p>
                </div>
                <button className="btn bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    <FaPlus className="mr-2" />
                    Add New Product
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Products', value: stats.total, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'In Stock', value: stats.inStock, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Low Stock', value: stats.lowStock, icon: <FaExclamationTriangle />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Out of Stock', value: stats.outOfStock, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Total Value', value: `$${stats.totalValue.toLocaleString()}`, icon: <FaDollarSign />, gradient: 'from-blue-500 to-blue-700' },
                    { label: 'Total Sold', value: stats.totalSold, icon: <FaShoppingCart />, gradient: 'from-orange-500 to-orange-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                        <p className="text-white/60 text-sm">{stat.label}</p>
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
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div>
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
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
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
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
                        <button className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300">
                            <FaDownload className="mr-1" /> Export
                        </button>
                        <button className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300">
                            <FaFilter className="mr-1" /> More Filters
                        </button>
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-purple-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                        >
                            <FaTh />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-purple-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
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
                            className="group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                        >
                            {/* Product Image */}
                            <div className="relative overflow-hidden h-48 bg-white/10">
                                <img 
                                    src={product.image} 
                                    alt={product.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3">
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border backdrop-blur-sm ${getStockBadge(product.status)}`}>
                                        {getStockIcon(product.status)}
                                    </span>
                                </div>
                                {product.stock <= 10 && product.stock > 0 && (
                                    <div className="absolute top-3 left-3 bg-yellow-500/90 text-white px-2 py-1 rounded-lg text-xs font-bold backdrop-blur-sm">
                                        Only {product.stock} left!
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <span className="text-xs text-purple-400 font-semibold">{product.category}</span>
                                    <div className="flex items-center gap-1 text-yellow-400">
                                        <FaStar size={12} />
                                        <span className="text-xs text-white">{product.rating}</span>
                                    </div>
                                </div>
                                <h3 className="text-white font-bold mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors duration-300">
                                    {product.title}
                                </h3>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-2xl font-bold text-white">${product.price}</span>
                                    <span className="text-xs text-white/60">Stock: {product.stock}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs text-white/60 mb-3">
                                    <span>Sold: {product.sold}</span>
                                    <span>{product.reviews} reviews</span>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleViewProduct(product)}
                                        className="flex-1 py-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1"
                                    >
                                        <FaEye size={12} /> View
                                    </button>
                                    <button className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300">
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
                                        <button onClick={() => handleSort('title')} className="flex items-center gap-2 text-white font-semibold hover:text-purple-300 transition-colors duration-300">
                                            Product {getSortIcon('title')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('category')} className="flex items-center gap-2 text-white font-semibold hover:text-purple-300 transition-colors duration-300">
                                            Category {getSortIcon('category')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('price')} className="flex items-center gap-2 text-white font-semibold hover:text-purple-300 transition-colors duration-300">
                                            Price {getSortIcon('price')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('stock')} className="flex items-center gap-2 text-white font-semibold hover:text-purple-300 transition-colors duration-300">
                                            Stock {getSortIcon('stock')}
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <button onClick={() => handleSort('sold')} className="flex items-center gap-2 text-white font-semibold hover:text-purple-300 transition-colors duration-300">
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
                                        className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                                    >
                                        <td className="px-6 py-4">
                                            <img src={product.image} alt={product.title} className="w-16 h-16 object-cover rounded-lg shadow-lg" />
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-white font-semibold group-hover:text-purple-300 transition-colors duration-300">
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
                                            <span className="text-white">{product.stock}</span>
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
                                                    className="p-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                >
                                                    <FaEye />
                                                </button>
                                                <button className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110">
                                                    <FaEdit />
                                                </button>
                                                <button className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110">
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
            <div className="flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl">
                <div className="text-white/70 text-sm">
                    Showing {indexOfFirstProduct + 1} to {Math.min(indexOfLastProduct, filteredProducts.length)} of {filteredProducts.length} products
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                    >
                        Previous
                    </button>
                    {[...Array(Math.min(5, totalPages))].map((_, i) => {
                        const pageNum = i + 1;
                        return (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(pageNum)}
                                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                    currentPage === pageNum
                                        ? 'bg-gradient-to-r from-purple-500 to-purple-700 text-white shadow-lg'
                                        : 'bg-white/10 hover:bg-white/20 text-white'
                                }`}
                            >
                                {pageNum}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Product Detail Modal */}
            {showModal && selectedProduct && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaBoxOpen className="text-purple-400" />
                                Product Details
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-3xl transition-colors duration-300">×</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Product Image */}
                            <div>
                                <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-96 object-cover rounded-xl shadow-2xl" />
                                <div className="grid grid-cols-4 gap-2 mt-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <img key={i} src={selectedProduct.image} alt="" className="w-full h-20 object-cover rounded-lg opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer" />
                                    ))}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-4">
                                <div>
                                    <span className="text-purple-400 text-sm font-semibold">{selectedProduct.category}</span>
                                    <h3 className="text-3xl font-bold text-white mt-1">{selectedProduct.title}</h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex items-center gap-1 text-yellow-400">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <FaStar key={i} size={16} className={i <= selectedProduct.rating ? '' : 'opacity-30'} />
                                            ))}
                                        </div>
                                        <span className="text-white">{selectedProduct.rating}</span>
                                        <span className="text-white/50">({selectedProduct.reviews} reviews)</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-4xl font-bold text-white">${selectedProduct.price}</span>
                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold border ${getStockBadge(selectedProduct.status)}`}>
                                        {getStockIcon(selectedProduct.status)}
                                        {getStockLabel(selectedProduct.status)}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                        <div className="flex items-center gap-2 text-blue-400 mb-1">
                                            <FaWarehouse />
                                            <span className="text-xs font-semibold text-white/70">Stock</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedProduct.stock}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                        <div className="flex items-center gap-2 text-green-400 mb-1">
                                            <FaShoppingCart />
                                            <span className="text-xs font-semibold text-white/70">Sold</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedProduct.sold}</p>
                                    </div>
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h4 className="text-white font-semibold mb-2">Product Description</h4>
                                    <p className="text-white/70 text-sm">
                                        This is a high-quality {selectedProduct.title} from our {selectedProduct.category} collection. 
                                        Perfect for everyday use with excellent durability and performance. 
                                        Backed by customer reviews and satisfaction guarantee.
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <button className="flex-1 btn bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white border-none shadow-lg">
                                        <FaEdit className="mr-2" /> Edit Product
                                    </button>
                                    <button className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white border-none shadow-lg">
                                        <FaTrash className="mr-2" /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;