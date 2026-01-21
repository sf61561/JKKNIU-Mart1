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
    FaTshirt, FaLaptop, FaHome, FaBook, FaGamepad, 
    FaDumbbell, FaShoppingCart, FaBaby, FaPaw, FaCar,
    FaGem, FaBriefcase, FaCouch, FaSpa, FaHeartbeat
} from 'react-icons/fa';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', icon: '' });

    const categoryIcons = {
        'Electronics': <FaLaptop />,
        'Fashion': <FaTshirt />,
        'Home & Kitchen': <FaHome />,
        'Beauty & Personal Care': <FaSpa />,
        'Sports & Outdoors': <FaDumbbell />,
        'Books': <FaBook />,
        'Toys & Games': <FaGamepad />,
        'Health & Wellness': <FaHeartbeat />,
        'Automotive': <FaCar />,
        'Jewelry & Accessories': <FaGem />,
        'Office Supplies': <FaBriefcase />,
        'Pet Supplies': <FaPaw />,
        'Baby Products': <FaBaby />,
        'Furniture': <FaCouch />,
        'Groceries': <FaShoppingCart />
    };

    // Fetch categories
    useEffect(() => {
        setTimeout(() => {
            const mockCategories = [
                { id: 1, name: 'Electronics', description: 'Electronic devices and accessories', products: 156, icon: 'FaLaptop', status: 'active', sales: 45678 },
                { id: 2, name: 'Fashion', description: 'Clothing and fashion accessories', products: 234, icon: 'FaTshirt', status: 'active', sales: 38921 },
                { id: 3, name: 'Home & Kitchen', description: 'Home appliances and kitchen items', products: 189, icon: 'FaHome', status: 'active', sales: 28456 },
                { id: 4, name: 'Beauty & Personal Care', description: 'Beauty and personal care products', products: 145, icon: 'FaSpa', status: 'active', sales: 22334 },
                { id: 5, name: 'Sports & Outdoors', description: 'Sports equipment and outdoor gear', products: 198, icon: 'FaDumbbell', status: 'active', sales: 19876 },
                { id: 6, name: 'Books', description: 'Books and educational materials', products: 87, icon: 'FaBook', status: 'active', sales: 12456 },
                { id: 7, name: 'Toys & Games', description: 'Toys and gaming products', products: 123, icon: 'FaGamepad', status: 'active', sales: 15678 },
                { id: 8, name: 'Health & Wellness', description: 'Health and wellness products', products: 76, icon: 'FaHeartbeat', status: 'active', sales: 10234 },
                { id: 9, name: 'Automotive', description: 'Car parts and accessories', products: 54, icon: 'FaCar', status: 'inactive', sales: 8945 },
                { id: 10, name: 'Jewelry & Accessories', description: 'Jewelry and fashion accessories', products: 92, icon: 'FaGem', status: 'active', sales: 18234 },
                { id: 11, name: 'Office Supplies', description: 'Office and school supplies', products: 67, icon: 'FaBriefcase', status: 'active', sales: 9876 },
                { id: 12, name: 'Pet Supplies', description: 'Pet food and accessories', products: 43, icon: 'FaPaw', status: 'active', sales: 7654 },
            ];
            setCategories(mockCategories);
            setFilteredCategories(mockCategories);
            setLoading(false);
        }, 1000);
    }, []);

    // Search filter
    useEffect(() => {
        if (searchTerm) {
            const filtered = categories.filter(cat => 
                cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cat.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredCategories(filtered);
        } else {
            setFilteredCategories(categories);
        }
    }, [searchTerm, categories]);

    const handleAddCategory = () => {
        setModalMode('add');
        setFormData({ name: '', description: '', icon: '' });
        setShowModal(true);
    };

    const handleEditCategory = (category) => {
        setModalMode('edit');
        setSelectedCategory(category);
        setFormData({ 
            name: category.name, 
            description: category.description, 
            icon: category.icon 
        });
        setShowModal(true);
    };

    const stats = {
        total: categories.length,
        active: categories.filter(c => c.status === 'active').length,
        totalProducts: categories.reduce((sum, c) => sum + c.products, 0),
        totalSales: categories.reduce((sum, c) => sum + c.sales, 0)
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
                        <FaTags className="text-indigo-400" />
                        Category Management
                    </h1>
                    <p className="text-white/70">Organize and manage your product categories</p>
                </div>
                <button 
                    onClick={handleAddCategory}
                    className="btn bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-600 hover:to-indigo-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6"
                >
                    <FaPlus className="mr-2" />
                    Add Category
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Categories', value: stats.total, icon: <FaTags />, gradient: 'from-indigo-500 to-indigo-700' },
                    { label: 'Active Categories', value: stats.active, icon: <FaCheck />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Total Products', value: stats.totalProducts, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Total Sales', value: `$${stats.totalSales.toLocaleString()}`, icon: <FaChartLine />, gradient: 'from-orange-500 to-orange-700' }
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

            {/* Search Bar */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="relative">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <input
                        type="text"
                        placeholder="Search categories by name or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                    />
                </div>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCategories.map((category) => (
                    <div 
                        key={category.id}
                        className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                        {/* Background gradient on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/0 to-purple-600/0 group-hover:from-indigo-400/20 group-hover:to-purple-600/20 transition-all duration-500"></div>
                        
                        <div className="relative z-10">
                            {/* Icon */}
                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-xl flex items-center justify-center text-white text-3xl shadow-lg mb-4 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                                {categoryIcons[category.name] || <FaTags />}
                            </div>

                            {/* Category Info */}
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                                {category.name}
                            </h3>
                            <p className="text-white/60 text-sm mb-4 line-clamp-2">{category.description}</p>

                            {/* Stats */}
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                                <div>
                                    <p className="text-white/50 text-xs">Products</p>
                                    <p className="text-white font-bold text-lg">{category.products}</p>
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs">Sales</p>
                                    <p className="text-white font-bold text-lg">${(category.sales/1000).toFixed(1)}k</p>
                                </div>
                                <div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                        category.status === 'active' 
                                            ? 'bg-green-500/20 text-green-300 border border-green-500/50' 
                                            : 'bg-gray-500/20 text-gray-300 border border-gray-500/50'
                                    }`}>
                                        {category.status}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button className="flex-1 py-2 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1">
                                    <FaEye size={12} /> View
                                </button>
                                <button 
                                    onClick={() => handleEditCategory(category)}
                                    className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300"
                                >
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

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl transform transition-all duration-300" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaTags className="text-indigo-400" />
                                {modalMode === 'add' ? 'Add New Category' : 'Edit Category'}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-3xl transition-colors duration-300">×</button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Category Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="Enter category name"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                                />
                            </div>
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Enter category description"
                                    rows="3"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                                />
                            </div>
                            <div>
                                <label className="block text-white/70 text-sm mb-2">Icon</label>
                                <select
                                    value={formData.icon}
                                    onChange={(e) => setFormData({...formData, icon: e.target.value})}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                                >
                                    <option value="" className="bg-gray-800">Select an icon</option>
                                    {Object.keys(categoryIcons).map(icon => (
                                        <option key={icon} value={icon} className="bg-gray-800">{icon}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button 
                                onClick={() => setShowModal(false)}
                                className="flex-1 btn bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300"
                            >
                                <FaTimes className="mr-2" /> Cancel
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-600 hover:to-indigo-800 text-white border-none shadow-lg">
                                <FaCheck className="mr-2" /> {modalMode === 'add' ? 'Add' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCategories;