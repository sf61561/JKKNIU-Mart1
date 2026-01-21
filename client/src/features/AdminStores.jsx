import React, { useState, useEffect } from 'react';
import { 
    FaStore, 
    FaSearch, 
    FaPlus,
    FaEdit,
    FaTrash,
    FaEye,
    FaStar,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaUser,
    FaBoxOpen,
    FaDollarSign,
    FaCheckCircle,
    FaTimesCircle,
    FaExclamationTriangle,
    FaFilter,
    FaChartLine,
    FaUserTag,
    FaCalendarAlt,
    FaImage,
    FaCheck,
    FaTimes,
    FaSortUp,
    FaSortDown,
    FaSort
} from 'react-icons/fa';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [filteredStores, setFilteredStores] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');
    const [loading, setLoading] = useState(true);
    const [selectedStore, setSelectedStore] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const storesPerPage = 9;

    // Fetch stores
    useEffect(() => {
        setTimeout(() => {
            const mockStores = [
                { 
                    id: 1, 
                    name: 'Tech Haven Electronics', 
                    owner: 'John Smith',
                    email: 'john@techhaven.com',
                    phone: '+1234567890',
                    address: '123 Tech Street, Silicon Valley, CA',
                    products: 156, 
                    sales: 45678,
                    rating: 4.8,
                    reviews: 234,
                    status: 'active',
                    joined: '2024-01-15',
                    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'
                },
                { 
                    id: 2, 
                    name: 'Fashion Forward Boutique', 
                    owner: 'Sarah Johnson',
                    email: 'sarah@fashionforward.com',
                    phone: '+1234567891',
                    address: '456 Style Avenue, New York, NY',
                    products: 234, 
                    sales: 38921,
                    rating: 4.6,
                    reviews: 189,
                    status: 'active',
                    joined: '2024-02-20',
                    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400'
                },
                { 
                    id: 3, 
                    name: 'Home Essentials Plus', 
                    owner: 'Mike Davis',
                    email: 'mike@homeessentials.com',
                    phone: '+1234567892',
                    address: '789 Home Road, Chicago, IL',
                    products: 189, 
                    sales: 28456,
                    rating: 4.5,
                    reviews: 145,
                    status: 'active',
                    joined: '2024-03-10',
                    image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400'
                },
                { 
                    id: 4, 
                    name: 'Sports & Fitness Pro', 
                    owner: 'Tom Wilson',
                    email: 'tom@sportsfitness.com',
                    phone: '+1234567893',
                    address: '321 Fitness Lane, Miami, FL',
                    products: 198, 
                    sales: 19876,
                    rating: 4.7,
                    reviews: 167,
                    status: 'pending',
                    joined: '2024-04-05',
                    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400'
                },
                { 
                    id: 5, 
                    name: 'Beauty Bliss Store', 
                    owner: 'Emily Brown',
                    email: 'emily@beautybliss.com',
                    phone: '+1234567894',
                    address: '654 Beauty Boulevard, LA, CA',
                    products: 145, 
                    sales: 22334,
                    rating: 4.9,
                    reviews: 278,
                    status: 'active',
                    joined: '2024-02-28',
                    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400'
                },
                { 
                    id: 6, 
                    name: 'Book Lovers Paradise', 
                    owner: 'David Lee',
                    email: 'david@booklovers.com',
                    phone: '+1234567895',
                    address: '987 Reading Road, Boston, MA',
                    products: 87, 
                    sales: 12456,
                    rating: 4.4,
                    reviews: 92,
                    status: 'suspended',
                    joined: '2024-03-15',
                    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'
                },
                { 
                    id: 7, 
                    name: 'Toy Kingdom', 
                    owner: 'Lisa Garcia',
                    email: 'lisa@toykingdom.com',
                    phone: '+1234567896',
                    address: '147 Play Street, Austin, TX',
                    products: 123, 
                    sales: 15678,
                    rating: 4.6,
                    reviews: 134,
                    status: 'active',
                    joined: '2024-04-20',
                    image: 'https://images.unsplash.com/photo-1560762484-813fc97650a0?w=400'
                },
                { 
                    id: 8, 
                    name: 'Pet Paradise Store', 
                    owner: 'Robert Chen',
                    email: 'robert@petparadise.com',
                    phone: '+1234567897',
                    address: '258 Pet Lane, Seattle, WA',
                    products: 43, 
                    sales: 7654,
                    rating: 4.3,
                    reviews: 67,
                    status: 'active',
                    joined: '2024-04-12',
                    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400'
                },
                { 
                    id: 9, 
                    name: 'Auto Parts Depot', 
                    owner: 'James Anderson',
                    email: 'james@autoparts.com',
                    phone: '+1234567898',
                    address: '369 Auto Street, Detroit, MI',
                    products: 54, 
                    sales: 8945,
                    rating: 4.2,
                    reviews: 54,
                    status: 'pending',
                    joined: '2024-04-25',
                    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400'
                },
            ];
            setStores(mockStores);
            setFilteredStores(mockStores);
            setLoading(false);
        }, 1000);
    }, []);

    // Filter and search
    useEffect(() => {
        let result = stores;

        if (searchTerm) {
            result = result.filter(store => 
                store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                store.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                store.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(store => store.status === filterStatus);
        }

        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'products' || sortBy === 'sales' || sortBy === 'rating') {
                aVal = parseFloat(aVal);
                bVal = parseFloat(bVal);
            }
            
            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        setFilteredStores(result);
        setCurrentPage(1);
    }, [searchTerm, filterStatus, sortBy, sortOrder, stores]);

    // Pagination
    const indexOfLastStore = currentPage * storesPerPage;
    const indexOfFirstStore = indexOfLastStore - storesPerPage;
    const currentStores = filteredStores.slice(indexOfFirstStore, indexOfLastStore);
    const totalPages = Math.ceil(filteredStores.length / storesPerPage);

    const getStatusBadge = (status) => {
        const statusStyles = {
            active: 'bg-green-500/20 text-green-300 border-green-500/50',
            pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            suspended: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusIcon = (status) => {
        switch(status) {
            case 'active': return <FaCheckCircle className="text-green-400" />;
            case 'pending': return <FaExclamationTriangle className="text-yellow-400" />;
            case 'suspended': return <FaTimesCircle className="text-red-400" />;
            default: return null;
        }
    };

    const handleViewStore = (store) => {
        setSelectedStore(store);
        setShowModal(true);
    };

    const stats = {
        total: stores.length,
        active: stores.filter(s => s.status === 'active').length,
        pending: stores.filter(s => s.status === 'pending').length,
        suspended: stores.filter(s => s.status === 'suspended').length,
        totalProducts: stores.reduce((sum, s) => sum + s.products, 0),
        totalSales: stores.reduce((sum, s) => sum + s.sales, 0)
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
                        <FaStore className="text-pink-400" />
                        Store Management
                    </h1>
                    <p className="text-white/70">Manage seller stores and monitor performance</p>
                </div>
                <button className="btn bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    <FaPlus className="mr-2" />
                    Add New Store
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Stores', value: stats.total, icon: <FaStore />, gradient: 'from-pink-500 to-pink-700' },
                    { label: 'Active Stores', value: stats.active, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Pending', value: stats.pending, icon: <FaExclamationTriangle />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Suspended', value: stats.suspended, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Total Products', value: stats.totalProducts, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Total Sales', value: `$${stats.totalSales.toLocaleString()}`, icon: <FaDollarSign />, gradient: 'from-orange-500 to-orange-700' }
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search stores by name, owner, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Status</option>
                            <option value="active" className="bg-gray-800">Active</option>
                            <option value="pending" className="bg-gray-800">Pending</option>
                            <option value="suspended" className="bg-gray-800">Suspended</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Stores Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentStores.map((store) => (
                    <div 
                        key={store.id}
                        className="group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                        {/* Store Image */}
                        <div className="relative h-40 overflow-hidden bg-white/10">
                            <img 
                                src={store.image} 
                                alt={store.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3">
                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border backdrop-blur-sm ${getStatusBadge(store.status)} capitalize`}>
                                    {getStatusIcon(store.status)}
                                    {store.status}
                                </span>
                            </div>
                        </div>

                        {/* Store Info */}
                        <div className="p-4">
                            <h3 className="text-white font-bold text-lg mb-1 group-hover:text-pink-300 transition-colors duration-300">
                                {store.name}
                            </h3>
                            <div className="flex items-center gap-1 mb-3">
                                <FaStar className="text-yellow-400" size={14} />
                                <span className="text-white font-semibold">{store.rating}</span>
                                <span className="text-white/50 text-xs">({store.reviews} reviews)</span>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-white/70 text-sm">
                                    <FaUser size={12} className="text-blue-400" />
                                    <span>{store.owner}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/70 text-sm">
                                    <FaEnvelope size={12} className="text-green-400" />
                                    <span className="truncate">{store.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/70 text-sm">
                                    <FaMapMarkerAlt size={12} className="text-red-400" />
                                    <span className="truncate">{store.address}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-white/10">
                                <div className="text-center">
                                    <p className="text-white font-bold">{store.products}</p>
                                    <p className="text-white/50 text-xs">Products</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-white font-bold">${(store.sales/1000).toFixed(1)}k</p>
                                    <p className="text-white/50 text-xs">Sales</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-white font-bold">{store.reviews}</p>
                                    <p className="text-white/50 text-xs">Reviews</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handleViewStore(store)}
                                    className="flex-1 py-2 bg-pink-500/20 hover:bg-pink-500/40 text-pink-300 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1"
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

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl">
                <div className="text-white/70 text-sm">
                    Showing {indexOfFirstStore + 1} to {Math.min(indexOfLastStore, filteredStores.length)} of {filteredStores.length} stores
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                    >
                        Previous
                    </button>
                    {[...Array(Math.min(5, totalPages))].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                currentPage === i + 1
                                    ? 'bg-gradient-to-r from-pink-500 to-pink-700 text-white shadow-lg'
                                    : 'bg-white/10 hover:bg-white/20 text-white'
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Store Detail Modal */}
            {showModal && selectedStore && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-3xl w-full shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaStore className="text-pink-400" />
                                Store Details
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-3xl transition-colors duration-300">×</button>
                        </div>

                        <div className="space-y-6">
                            {/* Store Header */}
                            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                <img src={selectedStore.image} alt={selectedStore.name} className="w-24 h-24 rounded-lg object-cover shadow-lg" />
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white mb-1">{selectedStore.name}</h3>
                                    <div className="flex items-center gap-2 mb-2">
                                        <FaStar className="text-yellow-400" />
                                        <span className="text-white font-semibold">{selectedStore.rating}</span>
                                        <span className="text-white/50 text-sm">({selectedStore.reviews} reviews)</span>
                                    </div>
                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(selectedStore.status)} capitalize`}>
                                        {getStatusIcon(selectedStore.status)}
                                        {selectedStore.status}
                                    </span>
                                </div>
                            </div>

                            {/* Store Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                                        <FaUser />
                                        <span className="text-xs font-semibold text-white/70">Owner</span>
                                    </div>
                                    <p className="text-white font-semibold">{selectedStore.owner}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-green-400 mb-2">
                                        <FaEnvelope />
                                        <span className="text-xs font-semibold text-white/70">Email</span>
                                    </div>
                                    <p className="text-white">{selectedStore.email}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                                        <FaPhone />
                                        <span className="text-xs font-semibold text-white/70">Phone</span>
                                    </div>
                                    <p className="text-white">{selectedStore.phone}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-orange-400 mb-2">
                                        <FaCalendarAlt />
                                        <span className="text-xs font-semibold text-white/70">Joined</span>
                                    </div>
                                    <p className="text-white">{selectedStore.joined}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 md:col-span-2">
                                    <div className="flex items-center gap-2 text-red-400 mb-2">
                                        <FaMapMarkerAlt />
                                        <span className="text-xs font-semibold text-white/70">Address</span>
                                    </div>
                                    <p className="text-white">{selectedStore.address}</p>
                                </div>
                            </div>

                            {/* Performance Metrics */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center text-white text-xl mx-auto mb-2">
                                        <FaBoxOpen />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white">{selectedStore.products}</h4>
                                    <p className="text-white/60 text-sm">Products</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center text-white text-xl mx-auto mb-2">
                                        <FaDollarSign />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white">${selectedStore.sales.toLocaleString()}</h4>
                                    <p className="text-white/60 text-sm">Total Sales</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-lg flex items-center justify-center text-white text-xl mx-auto mb-2">
                                        <FaChartLine />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white">{selectedStore.reviews}</h4>
                                    <p className="text-white/60 text-sm">Reviews</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6">
                            <button className="flex-1 btn bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white border-none shadow-lg">
                                <FaCheckCircle className="mr-2" /> Approve Store
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg">
                                <FaEdit className="mr-2" /> Edit Store
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white border-none shadow-lg">
                                <FaTimesCircle className="mr-2" /> Suspend
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminStores;