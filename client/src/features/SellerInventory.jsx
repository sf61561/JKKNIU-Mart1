import React, { useState, useEffect, useContext } from 'react';
import { 
    FaBoxes,
    FaExclamationTriangle,
    FaCheckCircle,
    FaTimesCircle,
    FaArrowUp,
    FaArrowDown,
    FaSearch,
    FaFilter,
    FaEdit,
    FaPlus,
    FaMinus,
    FaHistory,
    FaWarehouse,
    FaBox,
    FaChartLine,
    FaSyncAlt,
    FaEye,
    FaChevronDown,
    FaChevronUp,
    FaDownload,
    FaPrint,
    FaTag,
    FaLayerGroup,
    FaClock,
    FaTruck,
    FaChartBar
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const SellerInventory = () => {
    const {user} = useContext(AuthContext);
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [filterStock, setFilterStock] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showStockModal, setShowStockModal] = useState(false);
    const [stockAction, setStockAction] = useState('add');
    const [stockQuantity, setStockQuantity] = useState('');
    const [stockNote, setStockNote] = useState('');
    const [showHistoryModal, setShowHistoryModal] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            fetch(`http://localhost:3000/seller/${user?.seller_id}/store/inventory`)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            });
        }, 1000);
    }, [user]);
    // [
    //     {
    //         id: 8,
    //         name: 'Webcam HD 1080p',
    //         sku: 'WHD-008',
    //         category: 'Electronics',
    //         currentStock: 8,
    //         reorderPoint: 12,
    //         maxStock: 40,
    //         price: 69.99,
    //         lastRestocked: '2025-01-04',
    //         supplier: 'Vision Tech',
    //         location: 'Warehouse B - Shelf 10',
    //         image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=200',
    //         status: 'low-stock',
    //         history: [
    //             { date: '2025-01-04', type: 'restock', quantity: 20, note: 'Regular restock' },
    //             { date: '2025-01-03', type: 'sale', quantity: -12, note: 'Work from home demand' }
    //         ]
    //     }
    // ]

    // Calculate statistics
    const stats = {
        totalProducts: products.length,
        totalStock: products.reduce((acc, p) => acc + p.stock, 0),
        lowStock: products.filter(p => p.status === 'low-stock' || p.status === 'critical').length,
        outOfStock: products.filter(p => p.status === 'out-of-stock').length,
        inventoryValue: products.reduce((acc, p) => acc + (p.stock * p.price), 0)
    };

    const categories = ['all', ...new Set(products.map(p => p.category))];

    // Filter and sort products
    const filteredProducts = products
        .filter(product => {
            if (filterStock !== 'all') {
                if (filterStock === 'in-stock' && product.status !== 'in-stock') return false;
                if (filterStock === 'low-stock' && product.status !== 'low-stock') return false;
                if (filterStock === 'critical' && product.status !== 'critical') return false;
                if (filterStock === 'out-of-stock' && product.status !== 'out-of-stock') return false;
            }
            if (filterCategory !== 'all' && product.category !== filterCategory) return false;
            if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                !product.sku.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'name') return a.title.localeCompare(b.title);
            if (sortBy === 'stock-low') return a.stock - b.stock;
            if (sortBy === 'stock-high') return b.stock - a.stock;
            if (sortBy === 'value') return (b.stock * b.price) - (a.stock * a.price);
            return 0;
        });

    const getStockStatus = (product) => {
        if (product.stock === 0) return { label: 'Out of Stock', color: 'from-red-500 to-red-700', textColor: 'text-red-300', bgColor: 'bg-red-500/20' };
        if (product.stock < 10) return { label: 'Critical', color: 'from-orange-500 to-orange-700', textColor: 'text-orange-300', bgColor: 'bg-orange-500/20' };
        if (product.stock < product.reorderPoint) return { label: 'Low Stock', color: 'from-yellow-500 to-yellow-700', textColor: 'text-yellow-300', bgColor: 'bg-yellow-500/20' };
        return { label: 'In Stock', color: 'from-green-500 to-green-700', textColor: 'text-green-300', bgColor: 'bg-green-500/20' };
    };

    const getStockPercentage = (product) => {
        return Math.round((product.stock / product.maxStock) * 100);
    };

    const handleStockUpdate = () => {
        if (!selectedProduct || !stockQuantity || stockQuantity === '0') return;

        const quantity = parseInt(stockQuantity);
        const finalQuantity = stockAction === 'add' ? quantity : -quantity;
        setProducts(products.map(p => {
            if (p.id === selectedProduct.id) {
                const newStock = Math.max(0, p.stock + finalQuantity);
                let newStatus = 'in-stock';
                if (newStock === 0) newStatus = 'out-of-stock';
                else if (newStock < 10) newStatus = 'critical';
                else if (newStock < p.reorderPoint) newStatus = 'low-stock';
                fetch(`http://localhost:3000/seller/${user?.seller_id}/store/inventory/${p.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ newStock: newStock })
                }
                )
                return {
                    ...p,
                    stock: newStock,
                    status: newStatus,
                    lastRestocked: stockAction === 'add' ? new Date().toISOString().split('T')[0] : p.lastRestocked,
                    history: [
                        { 
                            date: new Date().toISOString().split('T')[0], 
                            type: stockAction === 'add' ? 'restock' : 'adjustment', 
                            quantity: finalQuantity, 
                            note: stockNote || (stockAction === 'add' ? 'Stock added' : 'Stock removed')
                        },
                        ...p.history
                    ]
                };
            }
            return p;
        }));

        setShowStockModal(false);
        setStockQuantity('');
        setStockNote('');
        setSelectedProduct(null);
    };

    const openStockModal = (product, action) => {
        setSelectedProduct(product);
        setStockAction(action);
        setShowStockModal(true);
    };

    const openHistoryModal = (product) => {
        setSelectedProduct(product);
        setShowHistoryModal(true);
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
                        <FaBoxes className="text-emerald-400" />
                        Inventory Management
                    </h1>
                    <p className="text-white/70">Track and manage your product stock levels</p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaBox />
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.totalProducts}</h3>
                        <p className="text-white/60 text-sm">Total Products</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-emerald-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaWarehouse />
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.totalStock}</h3>
                        <p className="text-white/60 text-sm">Total Units</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-yellow-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaExclamationTriangle />
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.lowStock}</h3>
                        <p className="text-white/60 text-sm">Low Stock Items</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaTimesCircle />
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">{stats.outOfStock}</h3>
                        <p className="text-white/60 text-sm">Out of Stock</p>
                    </div>
                </div>

                <div className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-700 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
                                <FaChartLine />
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">৳{stats.inventoryValue.toLocaleString()}</h3>
                        <p className="text-white/60 text-sm">Inventory Value</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Stock Status</label>
                            <select
                                value={filterStock}
                                onChange={(e) => setFilterStock(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all" className="bg-gray-800">All Status</option>
                                <option value="in-stock" className="bg-gray-800">In Stock</option>
                                <option value="low-stock" className="bg-gray-800">Low Stock</option>
                                <option value="critical" className="bg-gray-800">Critical</option>
                                <option value="out-of-stock" className="bg-gray-800">Out of Stock</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Category</label>
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat} className="bg-gray-800">
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-white/70 text-sm mb-2 block">Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="name" className="bg-gray-800">Product Name</option>
                                <option value="stock-low" className="bg-gray-800">Stock (Low to High)</option>
                                <option value="stock-high" className="bg-gray-800">Stock (High to Low)</option>
                                <option value="value" className="bg-gray-800">Inventory Value</option>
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
                    placeholder="Search by product name or SKU..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
            </div>

            {/* Inventory Table */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10">
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Product</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Current Stock</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Value</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-white/70 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-6 py-12 text-center">
                                        <FaBoxes className="text-6xl text-white/20 mx-auto mb-4" />
                                        <p className="text-white/60 text-lg">No products found matching your filters</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product) => {
                                    const stockStatus = getStockStatus(product);
                                    const stockPercentage = getStockPercentage(product);
                                    return (
                                        <tr key={product.id} className="hover:bg-white/5 transition-colors duration-200">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg border border-white/20" />
                                                    <div>
                                                        <p className="text-white font-semibold">{product.title}</p>
                                                        <p className="text-white/60 text-xs">${product.price}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-white font-bold text-lg">{product.stock}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 ${stockStatus.bgColor} ${stockStatus.textColor} text-xs font-bold rounded-full flex items-center gap-1 w-fit`}>
                                                    {product.status === 'out-of-stock' && <FaTimesCircle />}
                                                    {product.status === 'critical' && <FaExclamationTriangle />}
                                                    {product.status === 'low-stock' && <FaExclamationTriangle />}
                                                    {product.status === 'in-stock' && <FaCheckCircle />}
                                                    {stockStatus.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-emerald-400 font-bold">
                                                    ৳{(product.stock * product.price).toLocaleString()}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button 
                                                        onClick={() => openStockModal(product, 'add')}
                                                        className="p-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg transition-colors duration-200"
                                                        title="Add Stock"
                                                    >
                                                        <FaPlus size={14} />
                                                    </button>
                                                    <button 
                                                        onClick={() => openStockModal(product, 'remove')}
                                                        className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors duration-200"
                                                        title="Remove Stock"
                                                        disabled={product.stock === 0}
                                                    >
                                                        <FaMinus size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Summary */}
            {filteredProducts.length > 0 && (
                <div className="text-center text-white/60">
                    Showing {filteredProducts.length} of {products.length} products
                </div>
            )}

            {/* Stock Update Modal */}
            {showStockModal && selectedProduct && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                                {stockAction === 'add' ? <FaPlus className="text-emerald-400" /> : <FaMinus className="text-red-400" />}
                                {stockAction === 'add' ? 'Add Stock' : 'Remove Stock'}
                            </h3>
                            <button 
                                onClick={() => { setShowStockModal(false); setStockQuantity(''); setStockNote(''); }}
                                className="text-white/50 hover:text-white transition-colors"
                            >
                                <FaTimesCircle size={24} />
                            </button>
                        </div>

                        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="flex items-center gap-3 mb-2">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-12 h-12 object-cover rounded-lg" />
                                <div>
                                    <p className="text-white font-semibold">{selectedProduct.name}</p>
                                    <p className="text-white/60 text-sm">Current Stock: {selectedProduct.stock}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-white font-semibold mb-2 block">Quantity</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={stockQuantity}
                                    onChange={(e) => setStockQuantity(e.target.value)}
                                    placeholder="Enter quantity"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button 
                                onClick={() => { setShowStockModal(false); setStockQuantity(''); setStockNote(''); }}
                                className="flex-1 btn bg-white/10 hover:bg-white/20 text-white border border-white/20"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleStockUpdate}
                                disabled={!stockQuantity || stockQuantity === '0'}
                                className={`flex-1 btn border-none text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                                    stockAction === 'add' 
                                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800' 
                                        : 'bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800'
                                }`}
                            >
                                {stockAction === 'add' ? 'Add Stock' : 'Remove Stock'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* History Modal */}
            {/* {showHistoryModal && selectedProduct && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[80vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                                <FaHistory className="text-blue-400" />
                                Stock History
                            </h3>
                            <button 
                                onClick={() => setShowHistoryModal(false)}
                                className="text-white/50 hover:text-white transition-colors"
                            >
                                <FaTimesCircle size={24} />
                            </button>
                        </div>

                        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="flex items-center gap-3">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-16 h-16 object-cover rounded-lg" />
                                <div>
                                    <p className="text-white font-bold text-lg">{selectedProduct.name}</p>
                                    <p className="text-white/60 text-sm">SKU: {selectedProduct.sku}</p>
                                    <p className="text-emerald-400 font-semibold text-sm">Current Stock: {selectedProduct.currentStock}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {selectedProduct.history.map((entry, index) => (
                                <div 
                                    key={index}
                                    className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors duration-200"
                                >
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0 ${
                                        entry.type === 'restock' ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' :
                                        entry.type === 'sale' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                                        'bg-gradient-to-br from-orange-500 to-orange-700'
                                    }`}>
                                        {entry.type === 'restock' && <FaArrowUp />}
                                        {entry.type === 'sale' && <FaArrowDown />}
                                        {entry.type === 'adjustment' && <FaEdit />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-white font-semibold capitalize">{entry.type}</span>
                                            <span className={`text-lg font-bold ${entry.quantity > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                {entry.quantity > 0 ? '+' : ''}{entry.quantity}
                                            </span>
                                        </div>
                                        <p className="text-white/70 text-sm mb-1">{entry.note}</p>
                                        <p className="text-white/50 text-xs flex items-center gap-1">
                                            <FaClock size={10} />
                                            {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <button 
                                onClick={() => setShowHistoryModal(false)}
                                className="w-full btn bg-white/10 hover:bg-white/20 text-white border border-white/20"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )} */}
        </div>
    );
};

export default SellerInventory;