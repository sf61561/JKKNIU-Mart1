import React, { useState, useEffect } from 'react';
import { 
    FaTags, 
    FaSearch, 
    FaPlus,
    FaEdit,
    FaTrash,
    FaEye,
    FaImage,
    FaBoxOpen,
    FaChartLine,
    FaCheck,
    FaTimes,
    FaLayerGroup,
    FaSync,
    FaDownload,
    FaThLarge,
    FaThList,
    FaExclamationTriangle,
    FaCheckCircle,
    FaTshirt, FaLaptop, FaHome, FaBook, FaGamepad, 
    FaDumbbell, FaShoppingCart, FaBaby, FaPaw, FaCar,
    FaGem, FaBriefcase, FaCouch, FaSpa, FaHeartbeat,
    FaMoneyBillWave,
    FaStore
} from 'react-icons/fa';

const iconOptions = [
    { label: 'Electronics (Laptop)', value: 'Electronics', icon: <FaLaptop /> },
    { label: 'Fashion (T-Shirt)', value: 'Fashion', icon: <FaTshirt /> },
    { label: 'Home & Kitchen (Home)', value: 'Home & Kitchen', icon: <FaHome /> },
    { label: 'Beauty & Personal Care (Spa)', value: 'Beauty & Personal Care', icon: <FaSpa /> },
    { label: 'Sports & Outdoors (Dumbbell)', value: 'Sports & Outdoors', icon: <FaDumbbell /> },
    { label: 'Books (Book)', value: 'Books', icon: <FaBook /> },
    { label: 'Toys & Games (Gamepad)', value: 'Toys & Games', icon: <FaGamepad /> },
    { label: 'Health & Wellness (Heartbeat)', value: 'Health & Wellness', icon: <FaHeartbeat /> },
    { label: 'Automotive (Car)', value: 'Automotive', icon: <FaCar /> },
    { label: 'Jewelry & Accessories (Gem)', value: 'Jewelry & Accessories', icon: <FaGem /> },
    { label: 'Office Supplies (Briefcase)', value: 'Office Supplies', icon: <FaBriefcase /> },
    { label: 'Pet Supplies (Paw)', value: 'Pet Supplies', icon: <FaPaw /> },
    { label: 'Baby Products (Baby)', value: 'Baby Products', icon: <FaBaby /> },
    { label: 'Furniture (Couch)', value: 'Furniture', icon: <FaCouch /> },
    { label: 'Groceries (Cart)', value: 'Groceries', icon: <FaShoppingCart /> }
];

const categoryIcons = {
    'Electronics': <FaLaptop />,
    'FaLaptop': <FaLaptop />,
    'Fashion': <FaTshirt />,
    'FaTshirt': <FaTshirt />,
    'Home & Kitchen': <FaHome />,
    'FaHome': <FaHome />,
    'Beauty & Personal Care': <FaSpa />,
    'FaSpa': <FaSpa />,
    'Sports & Outdoors': <FaDumbbell />,
    'FaDumbbell': <FaDumbbell />,
    'Books': <FaBook />,
    'FaBook': <FaBook />,
    'Toys & Games': <FaGamepad />,
    'FaGamepad': <FaGamepad />,
    'Health & Wellness': <FaHeartbeat />,
    'FaHeartbeat': <FaHeartbeat />,
    'Automotive': <FaCar />,
    'FaCar': <FaCar />,
    'Jewelry & Accessories': <FaGem />,
    'FaGem': <FaGem />,
    'Office Supplies': <FaBriefcase />,
    'FaBriefcase': <FaBriefcase />,
    'Pet Supplies': <FaPaw />,
    'FaPaw': <FaPaw />,
    'Baby Products': <FaBaby />,
    'FaBaby': <FaBaby />,
    'Furniture': <FaCouch />,
    'FaCouch': <FaCouch />,
    'Groceries': <FaShoppingCart />,
    'FaShoppingCart': <FaShoppingCart />
};

const getCategoryIcon = (category) => {
    if (category.icon && categoryIcons[category.icon]) {
        return categoryIcons[category.icon];
    }
    if (categoryIcons[category.name]) {
        return categoryIcons[category.name];
    }
    return <FaTags />;
};

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [statusUpdatingId, setStatusUpdatingId] = useState(null);

    // Modals
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', icon: 'Electronics', status: 'active' });
    const [deleteConfirmCat, setDeleteConfirmCat] = useState(null);

    // View Products Modal
    const [viewProductsModal, setViewProductsModal] = useState(false);
    const [viewCategoryObj, setViewCategoryObj] = useState(null);
    const [categoryProducts, setCategoryProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);

    // Toast
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    // Fetch categories from database
    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await fetch('http://localhost:3000/admin/categories');
            if (!res.ok) throw new Error('Failed to fetch categories');
            const data = await res.json();
            setCategories(data);
            setFilteredCategories(data);
        } catch (err) {
            console.error('Error fetching categories:', err);
            showToast('Failed to load categories: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Search and status filter
    useEffect(() => {
        let result = [...categories];

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(cat => 
                cat.name.toLowerCase().includes(term) ||
                (cat.description && cat.description.toLowerCase().includes(term))
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(cat => cat.status === filterStatus);
        }

        setFilteredCategories(result);
    }, [searchTerm, filterStatus, categories]);

    // Add category click
    const handleAddCategory = () => {
        setModalMode('add');
        setSelectedCategory(null);
        setFormData({ name: '', description: '', icon: 'Electronics', status: 'active' });
        setShowModal(true);
    };

    // Edit category click
    const handleEditCategory = (category) => {
        setModalMode('edit');
        setSelectedCategory(category);
        setFormData({ 
            name: category.name, 
            description: category.description || '', 
            icon: category.icon || category.name || 'Electronics',
            status: category.status || 'active'
        });
        setShowModal(true);
    };

    // Submit Add / Edit
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            showToast('Please enter a category name', 'error');
            return;
        }

        try {
            setSubmitting(true);
            if (modalMode === 'add') {
                const res = await fetch('http://localhost:3000/admin/categories', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to add category');

                showToast(`Category "${formData.name}" added successfully`);
                setShowModal(false);
                fetchCategories();
            } else {
                const res = await fetch(`http://localhost:3000/admin/categories/${selectedCategory.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to update category');

                showToast(`Category "${formData.name}" updated successfully`);
                setShowModal(false);
                fetchCategories();
            }
        } catch (err) {
            console.error('Error saving category:', err);
            showToast(err.message, 'error');
        } finally {
            setSubmitting(false);
        }
    };

    // Toggle status (active / inactive)
    const handleToggleStatus = async (category) => {
        const nextStatus = category.status === 'active' ? 'inactive' : 'active';
        try {
            setStatusUpdatingId(category.id);
            const res = await fetch(`http://localhost:3000/admin/categories/${category.id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: nextStatus })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to update status');

            setCategories(prev => prev.map(c => c.id === category.id ? { ...c, status: nextStatus } : c));
            showToast(`Category "${category.name}" marked as ${nextStatus}`);
        } catch (err) {
            console.error('Error updating status:', err);
            showToast(err.message, 'error');
        } finally {
            setStatusUpdatingId(null);
        }
    };

    // Delete category
    const handleDeleteCategory = async (category) => {
        try {
            const res = await fetch(`http://localhost:3000/admin/categories/${category.id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to delete category');

            setCategories(prev => prev.filter(c => c.id !== category.id));
            setDeleteConfirmCat(null);
            showToast(`Category "${category.name}" deleted successfully`);
        } catch (err) {
            console.error('Error deleting category:', err);
            showToast(err.message, 'error');
            setDeleteConfirmCat(null);
        }
    };

    // View products in category
    const handleViewCategoryProducts = async (category) => {
        setViewCategoryObj(category);
        setViewProductsModal(true);
        try {
            setLoadingProducts(true);
            const res = await fetch(`http://localhost:3000/admin/categories/${encodeURIComponent(category.name)}/products`);
            if (!res.ok) throw new Error('Failed to load category products');
            const data = await res.json();
            setCategoryProducts(data);
        } catch (err) {
            console.error('Error loading products:', err);
            showToast(err.message, 'error');
        } finally {
            setLoadingProducts(false);
        }
    };

    // Export CSV
    const handleExportCSV = () => {
        if (filteredCategories.length === 0) {
            showToast('No categories to export', 'error');
            return;
        }

        const headers = ['ID', 'Category Name', 'Description', 'Status', 'Total Products', 'Total Sales (BDT)'];
        const csvRows = filteredCategories.map(c => [
            c.id,
            `"${(c.name || '').replace(/"/g, '""')}"`,
            `"${(c.description || '').replace(/"/g, '""')}"`,
            c.status,
            c.products || 0,
            c.sales || 0
        ]);

        const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...csvRows.map(r => r.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `jkkniu_mart_categories_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Categories exported to CSV');
    };

    const stats = {
        total: categories.length,
        active: categories.filter(c => c.status === 'active').length,
        totalProducts: categories.reduce((sum, c) => sum + (Number(c.products) || 0), 0),
        totalSales: categories.reduce((sum, c) => sum + (Number(c.sales) || 0), 0)
    };

    if (loading && categories.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-500"></div>
                <p className="text-white/70 font-medium">Loading categories from database...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 w-full max-w-full overflow-hidden">
            {/* Toast Notification */}
            {toast && (
                <div className="fixed top-20 right-6 z-50 animate-bounce">
                    <div className={`px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md border flex items-center gap-3 text-white ${
                        toast.type === 'error'
                            ? 'bg-red-500/90 border-red-400'
                            : 'bg-green-600/90 border-green-400'
                    }`}>
                        {toast.type === 'error' ? <FaExclamationTriangle /> : <FaCheckCircle />}
                        <span className="font-semibold text-sm">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaTags className="text-indigo-400" />
                        Category Management
                    </h1>
                    <p className="text-white/70">Organize and manage your product categories directly connected to the database</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button 
                        onClick={fetchCategories}
                        disabled={loading}
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-lg px-4 flex items-center gap-2"
                        title="Sync categories"
                    >
                        <FaSync className={loading ? 'animate-spin text-indigo-400' : 'text-indigo-400'} />
                        Sync
                    </button>
                    <button 
                        onClick={handleExportCSV}
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-lg px-4 flex items-center gap-2"
                        title="Export CSV"
                    >
                        <FaDownload />
                        Export
                    </button>
                    <button 
                        onClick={handleAddCategory}
                        className="btn bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-600 hover:to-indigo-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 flex items-center gap-2"
                    >
                        <FaPlus />
                        Add Category
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Categories', value: stats.total, icon: <FaTags />, gradient: 'from-indigo-500 to-indigo-700' },
                    { label: 'Active Categories', value: stats.active, icon: <FaCheck />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Total Products', value: stats.totalProducts, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Total Sales', value: `৳${stats.totalSales.toLocaleString()}`, icon: <FaMoneyBillWave />, gradient: 'from-orange-500 to-orange-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white truncate">{stat.value}</h3>
                        <p className="text-white/60 text-xs truncate">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Controls: Search, Filter, View Mode */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <input
                        type="text"
                        placeholder="Search categories by name or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-10 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 text-sm"
                    />
                    {searchTerm && (
                        <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white">
                            <FaTimes size={14} />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="all" className="bg-gray-800">All Status ({categories.length})</option>
                        <option value="active" className="bg-gray-800">Active ({stats.active})</option>
                        <option value="inactive" className="bg-gray-800">Inactive ({stats.total - stats.active})</option>
                    </select>

                    <div className="flex bg-white/10 p-1 rounded-xl border border-white/20">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
                            title="Grid View"
                        >
                            <FaThLarge size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'table' ? 'bg-indigo-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
                            title="Table View"
                        >
                            <FaThList size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {filteredCategories.length === 0 && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center text-white/60">
                    <FaTags className="mx-auto text-5xl mb-3 text-white/20" />
                    <p className="text-xl font-bold text-white/80">No categories found</p>
                    <p className="text-sm mt-1">Try searching for something else or add a new category.</p>
                </div>
            )}

            {/* Grid View */}
            {viewMode === 'grid' && filteredCategories.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredCategories.map((category) => {
                        const isUpdatingStatus = statusUpdatingId === category.id;

                        return (
                            <div 
                                key={category.id}
                                className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col justify-between"
                            >
                                {/* Background gradient on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/0 to-purple-600/0 group-hover:from-indigo-400/20 group-hover:to-purple-600/20 transition-all duration-500 pointer-events-none"></div>
                                
                                <div className="relative z-10">
                                    {/* Top Row: Icon & Status Toggle */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center text-white text-3xl shadow-lg transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                                            {getCategoryIcon(category)}
                                        </div>

                                        <button
                                            onClick={() => handleToggleStatus(category)}
                                            disabled={isUpdatingStatus}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                                                category.status === 'active' 
                                                    ? 'bg-green-500/20 text-green-300 border-green-500/50 hover:bg-green-500/30' 
                                                    : 'bg-gray-500/20 text-gray-300 border-gray-500/50 hover:bg-gray-500/30'
                                            }`}
                                            title="Click to toggle status"
                                        >
                                            {isUpdatingStatus ? 'Updating...' : category.status}
                                        </button>
                                    </div>

                                    {/* Category Info */}
                                    <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-indigo-300 transition-colors duration-300">
                                        {category.name}
                                    </h3>
                                    <p className="text-white/60 text-xs mb-4 line-clamp-2 min-h-[32px]">
                                        {category.description || 'No description provided.'}
                                    </p>

                                    {/* Stats */}
                                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                                        <div>
                                            <p className="text-white/50 text-[11px]">Products</p>
                                            <p className="text-white font-bold text-base">{category.products}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white/50 text-[11px]">Sales Revenue</p>
                                            <p className="text-green-400 font-bold text-base">৳{Number(category.sales)?.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="relative z-10 flex gap-2 pt-2">
                                    <button 
                                        onClick={() => handleViewCategoryProducts(category)}
                                        className="flex-1 py-2 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 rounded-lg transition-all duration-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                                        title="View Products in Category"
                                    >
                                        <FaEye size={12} /> View ({category.products})
                                    </button>
                                    <button 
                                        onClick={() => handleEditCategory(category)}
                                        className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                        title="Edit Category"
                                    >
                                        <FaEdit size={14} />
                                    </button>
                                    <button 
                                        onClick={() => setDeleteConfirmCat(category)}
                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                        title="Delete Category"
                                    >
                                        <FaTrash size={14} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && filteredCategories.length > 0 && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden w-full">
                    <div className="overflow-x-auto w-full">
                        <table className="w-full min-w-[750px] border-collapse text-left">
                            <thead className="bg-white/10 border-b border-white/20 text-white font-semibold text-sm">
                                <tr>
                                    <th className="px-5 py-4">Category</th>
                                    <th className="px-5 py-4">Description</th>
                                    <th className="px-5 py-4 text-center">Products</th>
                                    <th className="px-5 py-4 text-center">Sales Revenue</th>
                                    <th className="px-5 py-4 text-center">Status</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-sm">
                                {filteredCategories.map((category) => (
                                    <tr key={category.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-indigo-500/30 text-indigo-300 flex items-center justify-center text-lg border border-indigo-500/40">
                                                    {getCategoryIcon(category)}
                                                </div>
                                                <div>
                                                    <span className="font-bold text-white block">{category.name}</span>
                                                    <span className="text-white/40 text-xs font-mono">ID: #{category.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 max-w-xs">
                                            <p className="text-white/70 text-xs truncate" title={category.description}>
                                                {category.description || '—'}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white font-bold text-xs">
                                                {category.products}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap font-bold text-green-400">
                                            ৳{Number(category.sales)?.toLocaleString()}
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <button
                                                onClick={() => handleToggleStatus(category)}
                                                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                                    category.status === 'active' 
                                                        ? 'bg-green-500/20 text-green-300 border-green-500/50' 
                                                        : 'bg-gray-500/20 text-gray-300 border-gray-500/50'
                                                }`}
                                            >
                                                {category.status}
                                            </button>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-2">
                                                <button 
                                                    onClick={() => handleViewCategoryProducts(category)}
                                                    className="p-2 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 rounded-lg transition-all"
                                                    title="View Products"
                                                >
                                                    <FaEye size={14} />
                                                </button>
                                                <button 
                                                    onClick={() => handleEditCategory(category)}
                                                    className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all"
                                                    title="Edit Category"
                                                >
                                                    <FaEdit size={14} />
                                                </button>
                                                <button 
                                                    onClick={() => setDeleteConfirmCat(category)}
                                                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all"
                                                    title="Delete Category"
                                                >
                                                    <FaTrash size={14} />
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

            {/* Add / Edit Category Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                                <FaTags className="text-indigo-400" />
                                {modalMode === 'add' ? 'Add New Category' : `Edit Category: ${selectedCategory?.name}`}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/60 hover:text-white text-2xl leading-none">
                                <FaTimes size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-white/80 text-xs font-semibold mb-1.5">
                                    Category Name <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="e.g. Smart Watches, Organic Food"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-xs font-semibold mb-1.5">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Brief description of this category..."
                                    rows="3"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-white/80 text-xs font-semibold mb-1.5">Category Icon</label>
                                    <select
                                        value={formData.icon}
                                        onChange={(e) => setFormData({...formData, icon: e.target.value})}
                                        className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                                    >
                                        {iconOptions.map(opt => (
                                            <option key={opt.value} value={opt.value} className="bg-gray-800 text-white">
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-white/80 text-xs font-semibold mb-1.5">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                                        className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                                    >
                                        <option value="active" className="bg-gray-800 text-green-300">Active</option>
                                        <option value="inactive" className="bg-gray-800 text-gray-300">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-600 hover:to-indigo-800 text-white font-semibold rounded-xl text-sm shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                >
                                    {submitting ? (
                                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <FaCheck size={14} />
                                    )}
                                    {modalMode === 'add' ? 'Create Category' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* View Products in Category Modal */}
            {viewProductsModal && viewCategoryObj && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setViewProductsModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-indigo-600 rounded-xl text-white text-xl shadow">
                                    {getCategoryIcon(viewCategoryObj)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                        {viewCategoryObj.name} Products
                                    </h3>
                                    <p className="text-white/60 text-xs">
                                        {categoryProducts.length} total product(s) registered under this category
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setViewProductsModal(false)} className="text-white/60 hover:text-white">
                                <FaTimes size={18} />
                            </button>
                        </div>

                        {loadingProducts ? (
                            <div className="py-12 flex flex-col items-center justify-center text-white/60 gap-3">
                                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-400"></div>
                                <p className="text-sm">Loading products...</p>
                            </div>
                        ) : categoryProducts.length === 0 ? (
                            <div className="py-12 text-center text-white/50">
                                <FaBoxOpen className="mx-auto text-4xl mb-2 text-white/20" />
                                <p className="font-semibold text-white/70">No products found in this category</p>
                                <p className="text-xs">Products can be assigned to this category during product creation.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {categoryProducts.map(prod => (
                                    <div key={prod.product_id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <img 
                                            src={prod.image?.startsWith('http') ? prod.image : `http://localhost:3000/uploads/${prod.image}`}
                                            alt={prod.title}
                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'; }}
                                            className="w-12 h-12 rounded-lg object-cover border border-white/10 flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white font-semibold text-sm truncate">{prod.title}</p>
                                            <p className="text-white/50 text-xs">Store ID: #{prod.store_id} • Stock: {prod.stock || 0}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-green-400 font-bold text-sm">৳{Number(prod.price)?.toLocaleString()}</p>
                                            <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${prod.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-400'}`}>
                                                {prod.status || 'active'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="pt-4 border-t border-white/10 mt-5 flex justify-end">
                            <button
                                onClick={() => setViewProductsModal(false)}
                                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirmCat && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                        <div className="flex items-center gap-3 text-red-400 mb-3">
                            <FaExclamationTriangle size={24} />
                            <h3 className="text-lg font-bold text-white">Delete Category?</h3>
                        </div>
                        <p className="text-white/70 text-sm mb-2">
                            Are you sure you want to delete category <strong className="text-white">"{deleteConfirmCat.name}"</strong>?
                        </p>
                        {deleteConfirmCat.products > 0 && (
                            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs mb-4">
                                <strong>Warning:</strong> This category has <strong>{deleteConfirmCat.products}</strong> product(s) assigned to it. The system will prevent deletion until those products are reassigned or removed.
                            </div>
                        )}
                        <div className="flex justify-end gap-3 mt-4">
                            <button 
                                onClick={() => setDeleteConfirmCat(null)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => handleDeleteCategory(deleteConfirmCat)}
                                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm shadow flex items-center gap-2"
                            >
                                <FaTrash size={12} /> Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCategories;
