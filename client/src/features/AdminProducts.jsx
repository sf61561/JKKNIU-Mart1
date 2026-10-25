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
    FaChartLine,
    FaTimes,
    FaSync
} from 'react-icons/fa';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterStock, setFilterStock] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    // Modals state
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState(null);

    // Form states
    const [newProduct, setNewProduct] = useState({
        title: '',
        category: 'Electronics',
        price: '',
        stock: '',
        image_url: '',
        description: '',
        warranty_period: '1 Year',
        return_policy: '7 days',
        shipping_fee: 50
    });

    const [editProduct, setEditProduct] = useState(null);

    const fallbackImage = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    // Fetch products & categories from DB
    const fetchProductsAndCategories = async () => {
        try {
            setLoading(true);
            const [productsRes, categoriesRes] = await Promise.all([
                fetch('http://localhost:3000/admin/products'),
                fetch('http://localhost:3000/categories')
            ]);

            if (!productsRes.ok) throw new Error('Failed to fetch products');
            const productsData = await productsRes.json();
            setProducts(productsData);
            setFilteredProducts(productsData);

            if (categoriesRes.ok) {
                const catData = await categoriesRes.json();
                const catNames = catData.map(c => c.name || c);
                setCategories(catNames);
                if (catNames.length > 0) {
                    setNewProduct(prev => ({ ...prev, category: catNames[0] }));
                }
            }
        } catch (err) {
            console.error('Error fetching admin data:', err);
            showToast('Error loading data: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductsAndCategories();
    }, []);

    // Filter and search
    useEffect(() => {
        let result = [...products];

        if (searchTerm) {
            result = result.filter(product => 
                (product.title && product.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase()))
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
            
            if (sortBy === 'price' || sortBy === 'stock' || sortBy === 'sold' || sortBy === 'id' || sortBy === 'rating') {
                aVal = parseFloat(aVal) || 0;
                bVal = parseFloat(bVal) || 0;
            } else {
                aVal = (aVal || '').toString().toLowerCase();
                bVal = (bVal || '').toString().toLowerCase();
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

    // Handlers for Add, Edit, Delete
    const handleCreateProduct = async (e) => {
        e.preventDefault();
        if (!newProduct.title || !newProduct.price) {
            showToast('Title and Price are required', 'error');
            return;
        }

        try {
            setIsSubmitting(true);
            const res = await fetch('http://localhost:3000/admin/products/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProduct)
            });

            const data = await res.json();
            if (res.ok) {
                showToast('Product added successfully to database!', 'success');
                setShowAddModal(false);
                setNewProduct({
                    title: '',
                    category: categories[0] || 'Electronics',
                    price: '',
                    stock: '',
                    image_url: '',
                    description: '',
                    warranty_period: '1 Year',
                    return_policy: '7 days',
                    shipping_fee: 50
                });
                await fetchProductsAndCategories();
            } else {
                showToast(data.error || 'Failed to add product', 'error');
            }
        } catch (err) {
            console.error('Error adding product:', err);
            showToast(err.message, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        if (!editProduct || !editProduct.id) return;

        try {
            setIsSubmitting(true);
            const res = await fetch(`http://localhost:3000/admin/products/${editProduct.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editProduct)
            });

            const data = await res.json();
            if (res.ok) {
                showToast('Product updated successfully in database!', 'success');
                setShowEditModal(false);
                if (showModal && selectedProduct?.id === editProduct.id) {
                    setSelectedProduct(prev => ({ ...prev, ...editProduct }));
                }
                await fetchProductsAndCategories();
            } else {
                showToast(data.error || 'Failed to update product', 'error');
            }
        } catch (err) {
            console.error('Error updating product:', err);
            showToast(err.message, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteProduct = async (product) => {
        if (!product || !product.id) return;
        const confirmDelete = window.confirm(`Are you sure you want to delete "${product.title}"?`);
        if (!confirmDelete) return;

        try {
            const res = await fetch(`http://localhost:3000/admin/products/${product.id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (res.ok) {
                showToast(data.message || 'Product deleted successfully', 'success');
                if (showModal && selectedProduct?.id === product.id) {
                    setShowModal(false);
                }
                await fetchProductsAndCategories();
            } else {
                showToast(data.error || 'Failed to delete product', 'error');
            }
        } catch (err) {
            console.error('Delete error:', err);
            showToast(err.message, 'error');
        }
    };

    const handleOpenEdit = (product) => {
        setEditProduct({
            id: product.id,
            title: product.title || '',
            category: product.category || (categories[0] || 'Electronics'),
            price: product.price || 0,
            stock: product.stock !== undefined ? product.stock : 0,
            status: product.status || 'in_stock',
            image_url: product.image || '',
            description: product.product_description || '',
            warranty_period: product.warranty_period || '',
            return_policy: product.return_policy || '',
            shipping_fee: product.shipping_fee || 0
        });
        setShowEditModal(true);
    };

    // Export to CSV
    const handleExportCSV = () => {
        if (!filteredProducts.length) {
            showToast('No products to export', 'error');
            return;
        }

        const headers = ['ID', 'Title', 'Category', 'Price (৳)', 'Stock', 'Sold', 'Rating', 'Reviews', 'Status'];
        const csvRows = [
            headers.join(','),
            ...filteredProducts.map(p => [
                p.id,
                `"${(p.title || '').replace(/"/g, '""')}"`,
                `"${p.category || ''}"`,
                p.price,
                p.stock,
                p.sold,
                p.rating,
                p.reviews,
                p.status
            ].join(','))
        ];

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `jkkniu_products_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Exported catalog to CSV!', 'success');
    };

    // Pagination
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage) || 1;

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
        if (!status) return 'Unknown';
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
        totalValue: products.reduce((sum, p) => sum + (Number(p.price || 0) * Number(p.stock || 0)), 0),
        totalSold: products.reduce((sum, p) => sum + Number(p.sold || 0), 0)
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
                <p className="text-white/70 animate-pulse text-lg">Connecting to database & loading products...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Toast Notification */}
            {toast && (
                <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md border text-white font-medium flex items-center gap-3 transition-all duration-300 ${
                    toast.type === 'success' 
                        ? 'bg-green-600/90 border-green-400/50' 
                        : 'bg-red-600/90 border-red-400/50'
                }`}>
                    {toast.type === 'success' ? <FaCheckCircle className="text-xl" /> : <FaExclamationTriangle className="text-xl" />}
                    <span>{toast.message}</span>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaBoxOpen className="text-purple-400" />
                        Product Management
                    </h1>
                    <p className="text-white/70">Manage your product inventory and catalog directly connected to database</p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={fetchProductsAndCategories} 
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl px-4 py-2 transition-all flex items-center gap-2"
                        title="Sync with database"
                    >
                        <FaSync className="text-purple-400 hover:rotate-180 transition-transform duration-500" />
                        Sync
                    </button>
                    <button 
                        onClick={() => setShowAddModal(true)}
                        className="btn bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2"
                    >
                        <FaPlus />
                        Add New Product
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 w-full">
                {[
                    { label: 'Total Products', value: stats.total, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'In Stock', value: stats.inStock, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Low Stock', value: stats.lowStock, icon: <FaExclamationTriangle />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Out of Stock', value: stats.outOfStock, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Total Value', value: `৳${stats.totalValue.toLocaleString()}`, icon: <FaDollarSign />, gradient: 'from-blue-500 to-blue-700' },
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
                            {categories.map((cat, i) => (
                                <option key={i} value={cat} className="bg-gray-800">{cat}</option>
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
                        <button 
                            onClick={handleExportCSV}
                            className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1.5 transition-all duration-300 flex items-center gap-1.5"
                        >
                            <FaDownload /> Export CSV
                        </button>
                        <button 
                            onClick={() => { setSearchTerm(''); setFilterCategory('all'); setFilterStock('all'); }}
                            className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1.5 transition-all duration-300 flex items-center gap-1.5"
                        >
                            <FaFilter /> Reset Filters
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-white/60 text-sm mr-1">View:</span>
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-purple-500 text-white shadow-lg' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                            title="Grid View"
                        >
                            <FaTh />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-purple-500 text-white shadow-lg' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                            title="List View"
                        >
                            <FaList />
                        </button>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-12 text-center">
                    <FaBoxOpen className="text-6xl text-white/40 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">No Products Found</h3>
                    <p className="text-white/60 mb-6">No products match your current search and filter criteria.</p>
                    <button 
                        onClick={() => { setSearchTerm(''); setFilterCategory('all'); setFilterStock('all'); }}
                        className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-all"
                    >
                        Clear All Filters
                    </button>
                </div>
            )}

            {/* Products Display */}
            {filteredProducts.length > 0 && (
                viewMode === 'grid' ? (
                    // Grid View
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {currentProducts.map((product) => (
                            <div 
                                key={product.id}
                                className="group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col justify-between"
                            >
                                {/* Product Image */}
                                <div className="relative overflow-hidden h-48 bg-white/10 cursor-pointer" onClick={() => handleViewProduct(product)}>
                                    <img 
                                        src={product.image || fallbackImage} 
                                        alt={product.title}
                                        onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border backdrop-blur-sm ${getStockBadge(product.status)}`}>
                                            {getStockIcon(product.status)}
                                            {getStockLabel(product.status)}
                                        </span>
                                    </div>
                                    {product.stock <= 10 && product.stock > 0 && (
                                        <div className="absolute top-3 left-3 bg-yellow-500/90 text-white px-2 py-1 rounded-lg text-xs font-bold backdrop-blur-sm">
                                            Only {product.stock} left!
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="p-4 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between mb-2">
                                            <span className="text-xs text-purple-400 font-semibold">{product.category || 'General'}</span>
                                            <div className="flex items-center gap-1 text-yellow-400">
                                                <FaStar size={12} />
                                                <span className="text-xs text-white">{product.rating || '0.0'}</span>
                                            </div>
                                        </div>
                                        <h3 
                                            onClick={() => handleViewProduct(product)}
                                            className="text-white font-bold mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors duration-300 cursor-pointer"
                                            title={product.title}
                                        >
                                            {product.title}
                                        </h3>
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-2xl font-bold text-white">৳{Number(product.price).toLocaleString()}</span>
                                            <span className="text-xs text-white/60">Stock: {product.stock}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-white/60 mb-4">
                                            <span>Sold: {product.sold || 0}</span>
                                            <span>{product.reviews || 0} reviews</span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 pt-2 border-t border-white/10">
                                        <button 
                                            onClick={() => handleViewProduct(product)}
                                            className="flex-1 py-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1"
                                        >
                                            <FaEye size={12} /> View
                                        </button>
                                        <button 
                                            onClick={() => handleOpenEdit(product)}
                                            className="p-2.5 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300"
                                            title="Edit Product"
                                        >
                                            <FaEdit size={14} />
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteProduct(product)}
                                            className="p-2.5 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300"
                                            title="Delete Product"
                                        >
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
                                                <img 
                                                    src={product.image || fallbackImage} 
                                                    alt={product.title} 
                                                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                                                    className="w-16 h-16 object-cover rounded-lg shadow-lg cursor-pointer"
                                                    onClick={() => handleViewProduct(product)}
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <p 
                                                    onClick={() => handleViewProduct(product)}
                                                    className="text-white font-semibold group-hover:text-purple-300 transition-colors duration-300 cursor-pointer"
                                                >
                                                    {product.title}
                                                </p>
                                                {product.store_name && (
                                                    <span className="text-white/40 text-xs">Store: {product.store_name}</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-white/70 text-sm">{product.category}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-white font-bold">৳{Number(product.price).toLocaleString()}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-white">{product.stock}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-white">{product.sold || 0}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1">
                                                    <FaStar className="text-yellow-400" size={14} />
                                                    <span className="text-white">{product.rating || '0.0'}</span>
                                                    <span className="text-white/50 text-xs">({product.reviews || 0})</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${getStockBadge(product.status)}`}>
                                                    {getStockIcon(product.status)}
                                                    {getStockLabel(product.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button 
                                                        onClick={() => handleViewProduct(product)}
                                                        className="p-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="View Details"
                                                    >
                                                        <FaEye />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleOpenEdit(product)}
                                                        className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Edit Product"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteProduct(product)}
                                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Delete Product"
                                                    >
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
                )
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
                <div className="flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl flex-wrap gap-4">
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
            )}

            {/* Product Detail Modal */}
            {showModal && selectedProduct && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-slate-900/90 border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaBoxOpen className="text-purple-400" />
                                Product Details (ID: #{selectedProduct.id})
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300 p-2">
                                <FaTimes />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Product Image */}
                            <div>
                                <img 
                                    src={selectedProduct.image || fallbackImage} 
                                    alt={selectedProduct.title} 
                                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                                    className="w-full h-80 object-cover rounded-xl shadow-2xl border border-white/10" 
                                />
                                {selectedProduct.store_name && (
                                    <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                                        <span className="text-white/60 text-xs uppercase tracking-wider block">Seller Store</span>
                                        <span className="text-white font-semibold text-lg">{selectedProduct.store_name}</span>
                                    </div>
                                )}
                            </div>

                            {/* Product Info */}
                            <div className="space-y-4">
                                <div>
                                    <span className="text-purple-400 text-sm font-semibold">{selectedProduct.category}</span>
                                    <h3 className="text-2xl font-bold text-white mt-1">{selectedProduct.title}</h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex items-center gap-1 text-yellow-400">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <FaStar key={i} size={16} className={i <= Math.round(Number(selectedProduct.rating) || 0) ? '' : 'opacity-30'} />
                                            ))}
                                        </div>
                                        <span className="text-white font-medium">{selectedProduct.rating || '0.0'}</span>
                                        <span className="text-white/50">({selectedProduct.reviews || 0} reviews)</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-3xl font-bold text-white">৳{Number(selectedProduct.price).toLocaleString()}</span>
                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold border ${getStockBadge(selectedProduct.status)}`}>
                                        {getStockIcon(selectedProduct.status)}
                                        {getStockLabel(selectedProduct.status)}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                        <div className="flex items-center gap-2 text-blue-400 mb-1">
                                            <FaWarehouse />
                                            <span className="text-xs font-semibold text-white/70">Current Stock</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedProduct.stock}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                        <div className="flex items-center gap-2 text-green-400 mb-1">
                                            <FaShoppingCart />
                                            <span className="text-xs font-semibold text-white/70">Units Sold</span>
                                        </div>
                                        <p className="text-2xl font-bold text-white">{selectedProduct.sold || 0}</p>
                                    </div>
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h4 className="text-white font-semibold mb-2">Product Description</h4>
                                    <p className="text-white/70 text-sm whitespace-pre-line">
                                        {selectedProduct.product_description || 'No description provided.'}
                                    </p>
                                </div>

                                {(selectedProduct.warranty_period || selectedProduct.return_policy) && (
                                    <div className="grid grid-cols-2 gap-3 text-xs text-white/70">
                                        {selectedProduct.warranty_period && (
                                            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10">
                                                <span className="text-white/40 block">Warranty</span>
                                                <span className="text-white font-medium">{selectedProduct.warranty_period}</span>
                                            </div>
                                        )}
                                        {selectedProduct.return_policy && (
                                            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10">
                                                <span className="text-white/40 block">Return Policy</span>
                                                <span className="text-white font-medium">{selectedProduct.return_policy}</span>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <button 
                                        onClick={() => { setShowModal(false); handleOpenEdit(selectedProduct); }}
                                        className="flex-1 btn bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg flex items-center justify-center gap-2"
                                    >
                                        <FaEdit /> Edit Product
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteProduct(selectedProduct)}
                                        className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg flex items-center justify-center gap-2"
                                    >
                                        <FaTrash /> Delete Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add New Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaPlus className="text-purple-400" />
                                Add New Product to Catalog
                            </h2>
                            <button onClick={() => setShowAddModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300">
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleCreateProduct} className="space-y-4">
                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Product Title *</label>
                                <input 
                                    type="text" 
                                    required
                                    value={newProduct.title}
                                    onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                                    placeholder="e.g. Wireless Noise-Cancelling Earbuds"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Category *</label>
                                    <select
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    >
                                        {categories.map((c, i) => (
                                            <option key={i} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Price (৳) *</label>
                                    <input 
                                        type="number" 
                                        required
                                        min="0"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                        placeholder="e.g. 2500"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Stock Quantity *</label>
                                    <input 
                                        type="number" 
                                        required
                                        min="0"
                                        value={newProduct.stock}
                                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                        placeholder="e.g. 50"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Image URL</label>
                                <input 
                                    type="text" 
                                    value={newProduct.image_url}
                                    onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                                    placeholder="https://example.com/product-image.jpg"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Warranty Period</label>
                                    <input 
                                        type="text" 
                                        value={newProduct.warranty_period}
                                        onChange={(e) => setNewProduct({ ...newProduct, warranty_period: e.target.value })}
                                        placeholder="e.g. 1 Year Official"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Return Policy</label>
                                    <input 
                                        type="text" 
                                        value={newProduct.return_policy}
                                        onChange={(e) => setNewProduct({ ...newProduct, return_policy: e.target.value })}
                                        placeholder="e.g. 7 Days Return"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Product Description</label>
                                <textarea 
                                    rows="4"
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    placeholder="Enter complete product specifications and details..."
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button 
                                    type="button" 
                                    onClick={() => setShowAddModal(false)}
                                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg transition-all"
                                >
                                    {isSubmitting ? 'Saving...' : 'Add to Database'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Product Modal */}
            {showEditModal && editProduct && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowEditModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaEdit className="text-green-400" />
                                Edit Product (#{editProduct.id})
                            </h2>
                            <button onClick={() => setShowEditModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300">
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleUpdateProduct} className="space-y-4">
                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Product Title *</label>
                                <input 
                                    type="text" 
                                    required
                                    value={editProduct.title}
                                    onChange={(e) => setEditProduct({ ...editProduct, title: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Category</label>
                                    <select
                                        value={editProduct.category}
                                        onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        {categories.map((c, i) => (
                                            <option key={i} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Price (৳) *</label>
                                    <input 
                                        type="number" 
                                        required
                                        min="0"
                                        value={editProduct.price}
                                        onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Stock Quantity *</label>
                                    <input 
                                        type="number" 
                                        required
                                        min="0"
                                        value={editProduct.stock}
                                        onChange={(e) => setEditProduct({ ...editProduct, stock: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Image URL</label>
                                <input 
                                    type="text" 
                                    value={editProduct.image_url}
                                    onChange={(e) => setEditProduct({ ...editProduct, image_url: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Warranty Period</label>
                                    <input 
                                        type="text" 
                                        value={editProduct.warranty_period}
                                        onChange={(e) => setEditProduct({ ...editProduct, warranty_period: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Return Policy</label>
                                    <input 
                                        type="text" 
                                        value={editProduct.return_policy}
                                        onChange={(e) => setEditProduct({ ...editProduct, return_policy: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Product Description</label>
                                <textarea 
                                    rows="4"
                                    value={editProduct.description}
                                    onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button 
                                    type="button" 
                                    onClick={() => setShowEditModal(false)}
                                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg transition-all"
                                >
                                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
