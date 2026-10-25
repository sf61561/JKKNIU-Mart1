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
    FaSort,
    FaSync,
    FaDownload,
    FaThLarge,
    FaThList,
    FaGlobe,
    FaShieldAlt,
    FaMoneyBillWave,
    FaBan
} from 'react-icons/fa';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [sellers, setSellers] = useState([]);
    const [filteredStores, setFilteredStores] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [statusUpdatingId, setStatusUpdatingId] = useState(null);

    // Modals
    const [selectedStore, setSelectedStore] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);
    const [formMode, setFormMode] = useState('add'); // 'add' or 'edit'
    const [deleteConfirmStore, setDeleteConfirmStore] = useState(null);

    // Store products modal
    const [storeProductsModal, setStoreProductsModal] = useState(false);
    const [viewingStore, setViewingStore] = useState(null);
    const [storeProducts, setStoreProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);

    // Toast
    const [toast, setToast] = useState(null);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const storesPerPage = 9;

    // Form data
    const [formData, setFormData] = useState({
        name: '',
        seller_id: '',
        business_type: 'individual',
        description: '',
        address: '',
        website: '',
        status: 'active'
    });

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    // Fetch stores & sellers from database
    const fetchData = async () => {
        try {
            setLoading(true);
            const [storesRes, sellersRes] = await Promise.all([
                fetch('http://localhost:3000/admin/stores'),
                fetch('http://localhost:3000/admin/sellers-list')
            ]);

            if (!storesRes.ok) throw new Error('Failed to fetch stores from database');
            const storesData = await storesRes.json();
            setStores(storesData);
            setFilteredStores(storesData);

            if (sellersRes.ok) {
                const sellersData = await sellersRes.json();
                setSellers(sellersData);
            }
        } catch (err) {
            console.error('Error fetching stores data:', err);
            showToast('Failed to load stores: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Filter, search and sort
    useEffect(() => {
        let result = [...stores];

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(store => 
                store.name?.toLowerCase().includes(term) ||
                store.owner?.toLowerCase().includes(term) ||
                store.email?.toLowerCase().includes(term) ||
                store.phone?.includes(term) ||
                store.address?.toLowerCase().includes(term) ||
                store.business_type?.toLowerCase().includes(term)
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(store => store.status?.toLowerCase() === filterStatus.toLowerCase());
        }

        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'products' || sortBy === 'sales' || sortBy === 'rating' || sortBy === 'reviews' || sortBy === 'id') {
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

        setFilteredStores(result);
        setCurrentPage(1);
    }, [searchTerm, filterStatus, sortBy, sortOrder, stores]);

    // Handle sort toggle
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
        return sortOrder === 'asc' ? <FaSortUp className="text-pink-400" /> : <FaSortDown className="text-pink-400" />;
    };

    // Open Add Store Modal
    const handleAddStore = () => {
        setFormMode('add');
        setSelectedStore(null);
        setFormData({
            name: '',
            seller_id: sellers[0]?.seller_id || '',
            business_type: 'individual',
            description: '',
            address: '',
            website: '',
            status: 'active'
        });
        setShowFormModal(true);
    };

    // Open Edit Store Modal
    const handleEditStore = (store) => {
        setFormMode('edit');
        setSelectedStore(store);
        setFormData({
            name: store.name || '',
            seller_id: store.seller_id || '',
            business_type: store.business_type || 'individual',
            description: store.description || '',
            address: store.address || '',
            website: store.website || '',
            status: store.status || 'active'
        });
        setShowFormModal(true);
    };

    // Submit Add / Edit Form
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            showToast('Store name is required', 'error');
            return;
        }

        try {
            setSubmitting(true);
            if (formMode === 'add') {
                const res = await fetch('http://localhost:3000/admin/stores', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to add store');

                showToast(`Store "${formData.name}" created successfully`);
                setShowFormModal(false);
                fetchData();
            } else {
                const res = await fetch(`http://localhost:3000/admin/stores/${selectedStore.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Failed to update store');

                showToast(`Store "${formData.name}" updated successfully`);
                setShowFormModal(false);
                if (showDetailModal && selectedStore?.id === selectedStore.id) {
                    setShowDetailModal(false);
                }
                fetchData();
            }
        } catch (err) {
            console.error('Error saving store:', err);
            showToast(err.message, 'error');
        } finally {
            setSubmitting(false);
        }
    };

    // Update Store Status
    const handleUpdateStatus = async (storeId, newStatus) => {
        try {
            setStatusUpdatingId(storeId);
            const res = await fetch(`http://localhost:3000/admin/stores/${storeId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to update store status');

            setStores(prev => prev.map(s => {
                if (s.id === storeId) {
                    const updated = { ...s, status: newStatus };
                    if (selectedStore && selectedStore.id === storeId) {
                        setSelectedStore(updated);
                    }
                    return updated;
                }
                return s;
            }));

            showToast(`Store status updated to ${newStatus}`);
        } catch (err) {
            console.error('Error updating status:', err);
            showToast(err.message, 'error');
        } finally {
            setStatusUpdatingId(null);
        }
    };

    // Delete / Suspend Store
    const handleDeleteStore = async (storeId) => {
        try {
            const res = await fetch(`http://localhost:3000/admin/stores/${storeId}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to delete store');

            if (data.suspended) {
                showToast(data.message, 'error');
                setStores(prev => prev.map(s => s.id === storeId ? { ...s, status: 'suspended' } : s));
            } else {
                showToast('Store deleted successfully');
                setStores(prev => prev.filter(s => s.id !== storeId));
            }

            setDeleteConfirmStore(null);
            if (showDetailModal && selectedStore?.id === storeId) {
                setShowDetailModal(false);
            }
        } catch (err) {
            console.error('Error deleting store:', err);
            showToast(err.message, 'error');
            setDeleteConfirmStore(null);
        }
    };

    // View Store Details
    const handleViewStore = (store) => {
        setSelectedStore(store);
        setShowDetailModal(true);
    };

    // View Store Products
    const handleViewStoreProducts = async (store) => {
        setViewingStore(store);
        setStoreProductsModal(true);
        try {
            setLoadingProducts(true);
            const res = await fetch(`http://localhost:3000/admin/stores/${store.id}/products`);
            if (!res.ok) throw new Error('Failed to load store products');
            const data = await res.json();
            setStoreProducts(data);
        } catch (err) {
            console.error('Error fetching store products:', err);
            showToast(err.message, 'error');
        } finally {
            setLoadingProducts(false);
        }
    };

    // Export CSV
    const handleExportCSV = () => {
        if (filteredStores.length === 0) {
            showToast('No stores to export', 'error');
            return;
        }

        const headers = ['Store ID', 'Store Name', 'Owner', 'Email', 'Phone', 'Address', 'Business Type', 'Status', 'Total Products', 'Total Sales (BDT)', 'Rating', 'Reviews Count', 'Joined Date'];
        const csvRows = filteredStores.map(s => [
            s.id,
            `"${(s.name || '').replace(/"/g, '""')}"`,
            `"${(s.owner || '').replace(/"/g, '""')}"`,
            `"${(s.email || '').replace(/"/g, '""')}"`,
            `"${(s.phone || '').replace(/"/g, '""')}"`,
            `"${(s.address || '').replace(/"/g, '""')}"`,
            `"${(s.business_type || '').replace(/"/g, '""')}"`,
            s.status,
            s.products || 0,
            s.sales || 0,
            s.rating || 5.0,
            s.reviews || 0,
            s.joined || ''
        ]);

        const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...csvRows.map(r => r.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `jkkniu_mart_stores_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Stores exported to CSV successfully');
    };

    // Status helpers
    const getStatusBadge = (status) => {
        const statusStyles = {
            active: 'bg-green-500/20 text-green-300 border-green-500/50',
            pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            suspended: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status?.toLowerCase()] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusIcon = (status) => {
        switch(status?.toLowerCase()) {
            case 'active': return <FaCheckCircle className="text-green-400" />;
            case 'pending': return <FaExclamationTriangle className="text-yellow-400" />;
            case 'suspended': return <FaTimesCircle className="text-red-400" />;
            default: return <FaStore className="text-gray-400" />;
        }
    };

    // Pagination calculations
    const indexOfLastStore = currentPage * storesPerPage;
    const indexOfFirstStore = indexOfLastStore - storesPerPage;
    const currentStores = filteredStores.slice(indexOfFirstStore, indexOfLastStore);
    const totalPages = Math.ceil(filteredStores.length / storesPerPage) || 1;

    const stats = {
        total: stores.length,
        active: stores.filter(s => s.status?.toLowerCase() === 'active').length,
        pending: stores.filter(s => s.status?.toLowerCase() === 'pending').length,
        suspended: stores.filter(s => s.status?.toLowerCase() === 'suspended').length,
        totalProducts: stores.reduce((sum, s) => sum + (Number(s.products) || 0), 0),
        totalSales: stores.reduce((sum, s) => sum + (Number(s.sales) || 0), 0)
    };

    if (loading && stores.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
                <p className="text-white/70 font-medium">Loading stores from database...</p>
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
                        <FaStore className="text-pink-400" />
                        Store Management
                    </h1>
                    <p className="text-white/70">Manage seller stores, monitor merchant performance, and verify businesses</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button 
                        onClick={fetchData}
                        disabled={loading}
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-lg px-4 flex items-center gap-2"
                        title="Sync with database"
                    >
                        <FaSync className={loading ? 'animate-spin text-pink-400' : 'text-pink-400'} />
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
                        onClick={handleAddStore}
                        className="btn bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 flex items-center gap-2"
                    >
                        <FaPlus />
                        Add New Store
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { label: 'Total Stores', value: stats.total, icon: <FaStore />, gradient: 'from-pink-500 to-pink-700' },
                    { label: 'Active Stores', value: stats.active, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Pending', value: stats.pending, icon: <FaExclamationTriangle />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Suspended', value: stats.suspended, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Total Products', value: stats.totalProducts, icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Total Sales', value: `৳${stats.totalSales.toLocaleString()}`, icon: <FaMoneyBillWave />, gradient: 'from-emerald-500 to-teal-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white truncate">{stat.value}</h3>
                        <p className="text-white/60 text-xs truncate">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Filters and Search Bar */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <input
                        type="text"
                        placeholder="Search stores by name, seller owner, email, address..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-10 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300 text-sm"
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
                        className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                        <option value="all" className="bg-gray-800">All Status ({stores.length})</option>
                        <option value="active" className="bg-gray-800">Active ({stats.active})</option>
                        <option value="pending" className="bg-gray-800">Pending ({stats.pending})</option>
                        <option value="suspended" className="bg-gray-800">Suspended ({stats.suspended})</option>
                    </select>

                    <div className="flex bg-white/10 p-1 rounded-xl border border-white/20">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'grid' ? 'bg-pink-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
                            title="Grid View"
                        >
                            <FaThLarge size={16} />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-lg transition-all duration-200 ${viewMode === 'table' ? 'bg-pink-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
                            title="Table View"
                        >
                            <FaThList size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {filteredStores.length === 0 && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center text-white/60">
                    <FaStore className="mx-auto text-5xl mb-3 text-white/20" />
                    <p className="text-xl font-bold text-white/80">No stores found</p>
                    <p className="text-sm mt-1">Try adjusting your search criteria or register a new store.</p>
                </div>
            )}

            {/* Grid View */}
            {viewMode === 'grid' && filteredStores.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentStores.map((store) => {
                        const isUpdating = statusUpdatingId === store.id;

                        return (
                            <div 
                                key={store.id}
                                className="group bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    {/* Store Banner / Image */}
                                    <div className="relative h-44 overflow-hidden bg-slate-800">
                                        <img 
                                            src={store.image} 
                                            alt={store.name}
                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'; }}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-black/30 pointer-events-none"></div>

                                        {/* Logo pill */}
                                        <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                                            <img 
                                                src={store.logo} 
                                                alt={store.name} 
                                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100'; }}
                                                className="w-12 h-12 rounded-xl object-cover border-2 border-white/30 shadow-lg bg-white"
                                            />
                                            <div>
                                                <h3 className="text-white font-bold text-base leading-tight drop-shadow-md truncate max-w-[170px]">
                                                    {store.name}
                                                </h3>
                                                <span className="text-pink-300 text-xs font-semibold uppercase tracking-wider">
                                                    {store.business_type}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Status dropdown */}
                                        <div className="absolute top-3 right-3">
                                            <select
                                                value={store.status}
                                                disabled={isUpdating}
                                                onChange={(e) => handleUpdateStatus(store.id, e.target.value)}
                                                className={`appearance-none cursor-pointer px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md transition-all shadow-md ${getStatusBadge(store.status)} focus:outline-none`}
                                            >
                                                <option value="active" className="bg-gray-800 text-green-300">Active</option>
                                                <option value="pending" className="bg-gray-800 text-yellow-300">Pending</option>
                                                <option value="suspended" className="bg-gray-800 text-red-300">Suspended</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Store Details Body */}
                                    <div className="p-5 space-y-4">
                                        <div className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-1.5">
                                                <FaStar className="text-yellow-400" size={14} />
                                                <span className="text-white font-bold">{store.rating}</span>
                                                <span className="text-white/50">({store.reviews} reviews)</span>
                                            </div>
                                            <span className="text-white/40 font-mono">Store #{store.id}</span>
                                        </div>

                                        <p className="text-white/60 text-xs line-clamp-2 min-h-[32px]">
                                            {store.description || 'No store description provided.'}
                                        </p>

                                        <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                                            <div className="flex items-center gap-2 text-white/80">
                                                <FaUser size={12} className="text-blue-400 flex-shrink-0" />
                                                <span className="truncate">{store.owner}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-white/80">
                                                <FaEnvelope size={12} className="text-green-400 flex-shrink-0" />
                                                <span className="truncate">{store.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-white/80">
                                                <FaMapMarkerAlt size={12} className="text-red-400 flex-shrink-0" />
                                                <span className="truncate">{store.address}</span>
                                            </div>
                                        </div>

                                        {/* Performance stats */}
                                        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
                                            <div className="bg-white/5 p-2 rounded-xl">
                                                <p className="text-white font-bold text-sm">{store.products}</p>
                                                <p className="text-white/50 text-[10px]">Products</p>
                                            </div>
                                            <div className="bg-white/5 p-2 rounded-xl">
                                                <p className="text-green-400 font-bold text-sm">৳{Number(store.sales)?.toLocaleString()}</p>
                                                <p className="text-white/50 text-[10px]">Total Sales</p>
                                            </div>
                                            <div className="bg-white/5 p-2 rounded-xl">
                                                <p className="text-white font-bold text-sm">{store.reviews}</p>
                                                <p className="text-white/50 text-[10px]">Reviews</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions footer */}
                                <div className="p-5 pt-0 flex gap-2">
                                    <button 
                                        onClick={() => handleViewStore(store)}
                                        className="flex-1 py-2 bg-pink-500/20 hover:bg-pink-500/40 text-pink-300 rounded-lg transition-all duration-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                                        title="View Store Details"
                                    >
                                        <FaEye size={12} /> Details
                                    </button>
                                    <button 
                                        onClick={() => handleViewStoreProducts(store)}
                                        className="py-2 px-3 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 text-xs font-semibold flex items-center justify-center gap-1"
                                        title="View Products in Store"
                                    >
                                        <FaBoxOpen size={13} /> ({store.products})
                                    </button>
                                    <button 
                                        onClick={() => handleEditStore(store)}
                                        className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                        title="Edit Store"
                                    >
                                        <FaEdit size={13} />
                                    </button>
                                    <button 
                                        onClick={() => setDeleteConfirmStore(store)}
                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                        title="Delete or Suspend Store"
                                    >
                                        <FaTrash size={13} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && filteredStores.length > 0 && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden w-full">
                    <div className="overflow-x-auto w-full">
                        <table className="w-full min-w-[850px] border-collapse text-left">
                            <thead className="bg-white/10 border-b border-white/20 text-white font-semibold text-sm">
                                <tr>
                                    <th className="px-5 py-4">
                                        <button onClick={() => handleSort('id')} className="flex items-center gap-1.5 text-white hover:text-pink-300">
                                            Store {getSortIcon('id')}
                                        </button>
                                    </th>
                                    <th className="px-5 py-4">Owner / Contact</th>
                                    <th className="px-5 py-4 text-center">
                                        <button onClick={() => handleSort('products')} className="flex items-center gap-1.5 text-white hover:text-pink-300 mx-auto">
                                            Products {getSortIcon('products')}
                                        </button>
                                    </th>
                                    <th className="px-5 py-4 text-center">
                                        <button onClick={() => handleSort('sales')} className="flex items-center gap-1.5 text-white hover:text-pink-300 mx-auto">
                                            Sales (BDT) {getSortIcon('sales')}
                                        </button>
                                    </th>
                                    <th className="px-5 py-4 text-center">Rating</th>
                                    <th className="px-5 py-4 text-center">Status</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-sm">
                                {currentStores.map((store) => (
                                    <tr key={store.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <img 
                                                    src={store.logo} 
                                                    alt={store.name} 
                                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100'; }}
                                                    className="w-10 h-10 rounded-xl object-cover border border-white/20 bg-white"
                                                />
                                                <div>
                                                    <span className="font-bold text-white block">{store.name}</span>
                                                    <span className="text-white/40 text-xs font-mono">Store #{store.id} • {store.business_type}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 max-w-[200px]">
                                            <p className="text-white font-semibold text-xs truncate">{store.owner}</p>
                                            <p className="text-white/50 text-xs truncate">{store.email}</p>
                                            <p className="text-white/40 text-[11px] truncate">{store.phone}</p>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-white font-bold text-xs">
                                                {store.products}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap font-bold text-green-400">
                                            ৳{Number(store.sales)?.toLocaleString()}
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-1 text-xs">
                                                <FaStar className="text-yellow-400" size={12} />
                                                <span className="text-white font-semibold">{store.rating}</span>
                                                <span className="text-white/40">({store.reviews})</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <select
                                                value={store.status}
                                                onChange={(e) => handleUpdateStatus(store.id, e.target.value)}
                                                className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadge(store.status)} bg-slate-800 cursor-pointer focus:outline-none`}
                                            >
                                                <option value="active">Active</option>
                                                <option value="pending">Pending</option>
                                                <option value="suspended">Suspended</option>
                                            </select>
                                        </td>
                                        <td className="px-5 py-4 text-center whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-1.5">
                                                <button 
                                                    onClick={() => handleViewStore(store)}
                                                    className="p-2 bg-pink-500/20 hover:bg-pink-500/40 text-pink-300 rounded-lg transition-all"
                                                    title="View Store"
                                                >
                                                    <FaEye size={13} />
                                                </button>
                                                <button 
                                                    onClick={() => handleViewStoreProducts(store)}
                                                    className="p-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all"
                                                    title="View Products"
                                                >
                                                    <FaBoxOpen size={13} />
                                                </button>
                                                <button 
                                                    onClick={() => handleEditStore(store)}
                                                    className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all"
                                                    title="Edit Store"
                                                >
                                                    <FaEdit size={13} />
                                                </button>
                                                <button 
                                                    onClick={() => setDeleteConfirmStore(store)}
                                                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all"
                                                    title="Delete Store"
                                                >
                                                    <FaTrash size={13} />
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
            <div className="flex items-center justify-between flex-wrap gap-4 px-6 py-4 bg-white/5 border-t border-white/10 rounded-2xl">
                <div className="text-white/70 text-sm">
                    Showing {filteredStores.length > 0 ? indexOfFirstStore + 1 : 0} to {Math.min(indexOfLastStore, filteredStores.length)} of {filteredStores.length} stores
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-all duration-300"
                    >
                        Previous
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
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
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-all duration-300"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Store Details Modal */}
            {showDetailModal && selectedStore && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowDetailModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-3xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaStore className="text-pink-400" />
                                Store Details - {selectedStore.name}
                            </h2>
                            <button onClick={() => setShowDetailModal(false)} className="text-white/60 hover:text-white">
                                <FaTimes size={20} />
                            </button>
                        </div>

                        {/* Store Header Banner */}
                        <div className="relative rounded-2xl overflow-hidden mb-6 border border-white/20 h-48 bg-slate-800">
                            <img 
                                src={selectedStore.image} 
                                alt={selectedStore.name} 
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800'; }}
                                className="w-full h-full object-cover" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                            
                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between flex-wrap gap-3">
                                <div className="flex items-center gap-4">
                                    <img 
                                        src={selectedStore.logo} 
                                        alt={selectedStore.name} 
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100'; }}
                                        className="w-16 h-16 rounded-xl object-cover border-2 border-white shadow-xl bg-white" 
                                    />
                                    <div>
                                        <h3 className="text-2xl font-bold text-white leading-tight">{selectedStore.name}</h3>
                                        <p className="text-pink-300 text-xs font-semibold uppercase">{selectedStore.business_type} • ID: #{selectedStore.id}</p>
                                    </div>
                                </div>
                                <div>
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadge(selectedStore.status)} capitalize`}>
                                        {getStatusIcon(selectedStore.status)}
                                        {selectedStore.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Performance Grid */}
                        <div className="grid grid-cols-4 gap-3 mb-6 text-center">
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                <p className="text-white/50 text-xs mb-1">Products</p>
                                <h4 className="text-xl font-bold text-white">{selectedStore.products}</h4>
                            </div>
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                <p className="text-white/50 text-xs mb-1">Total Sales</p>
                                <h4 className="text-xl font-bold text-green-400">৳{Number(selectedStore.sales)?.toLocaleString()}</h4>
                            </div>
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                <p className="text-white/50 text-xs mb-1">Rating</p>
                                <h4 className="text-xl font-bold text-yellow-400 flex items-center justify-center gap-1">
                                    <FaStar size={14} /> {selectedStore.rating}
                                </h4>
                            </div>
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                                <p className="text-white/50 text-xs mb-1">Reviews</p>
                                <h4 className="text-xl font-bold text-white">{selectedStore.reviews}</h4>
                            </div>
                        </div>

                        {/* Detailed Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs">
                            {/* Merchant Info */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3">
                                <h4 className="text-white font-bold text-sm flex items-center gap-2 border-b border-white/10 pb-2">
                                    <FaUser className="text-blue-400" />
                                    Seller & Ownership
                                </h4>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Seller Full Name:</span>
                                    <span className="font-semibold text-white">{selectedStore.owner}</span>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Email:</span>
                                    <a href={`mailto:${selectedStore.email}`} className="text-blue-300 hover:underline">{selectedStore.email}</a>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Phone:</span>
                                    <span className="font-mono text-green-300">{selectedStore.phone}</span>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Joined Date:</span>
                                    <span className="text-white">{selectedStore.joined}</span>
                                </div>
                            </div>

                            {/* Store Details & Policies */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3">
                                <h4 className="text-white font-bold text-sm flex items-center gap-2 border-b border-white/10 pb-2">
                                    <FaShieldAlt className="text-purple-400" />
                                    Business Information
                                </h4>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Website:</span>
                                    <span>{selectedStore.website || 'None'}</span>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Tax / TIN:</span>
                                    <span>{selectedStore.tax_id || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Return Policy:</span>
                                    <span>{selectedStore.return_policy || 'Standard'}</span>
                                </div>
                                <div className="flex justify-between text-white/80">
                                    <span className="text-white/50">Shipping Policy:</span>
                                    <span>{selectedStore.shipping_policy || 'Nationwide'}</span>
                                </div>
                            </div>

                            {/* Full Address */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 md:col-span-2">
                                <span className="text-white/50 block mb-1 font-semibold flex items-center gap-1.5">
                                    <FaMapMarkerAlt className="text-red-400" /> Physical Store Address:
                                </span>
                                <p className="text-white text-sm bg-white/5 p-2 rounded border border-white/10">
                                    {selectedStore.address}
                                </p>
                            </div>
                        </div>

                        {/* Modal Action Buttons */}
                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10 flex-wrap">
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handleUpdateStatus(selectedStore.id, 'active')}
                                    className="btn bg-green-600 hover:bg-green-700 text-white text-xs border-none shadow px-3.5 flex items-center gap-1.5"
                                >
                                    <FaCheckCircle /> Approve / Activate
                                </button>
                                <button 
                                    onClick={() => handleUpdateStatus(selectedStore.id, 'suspended')}
                                    className="btn bg-red-600 hover:bg-red-700 text-white text-xs border-none shadow px-3.5 flex items-center gap-1.5"
                                >
                                    <FaBan /> Suspend Store
                                </button>
                                <button 
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        handleViewStoreProducts(selectedStore);
                                    }}
                                    className="btn bg-purple-600 hover:bg-purple-700 text-white text-xs border-none shadow px-3.5 flex items-center gap-1.5"
                                >
                                    <FaBoxOpen /> View Products
                                </button>
                            </div>
                            <button 
                                onClick={() => setShowDetailModal(false)}
                                className="btn bg-white/10 hover:bg-white/20 text-white text-xs border border-white/20 px-5"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add / Edit Store Modal */}
            {showFormModal && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowFormModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
                                <FaStore className="text-pink-400" />
                                {formMode === 'add' ? 'Add New Store' : `Edit Store: ${selectedStore?.name}`}
                            </h2>
                            <button onClick={() => setShowFormModal(false)} className="text-white/60 hover:text-white">
                                <FaTimes size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                            <div>
                                <label className="block text-white/80 font-semibold mb-1">
                                    Store Name <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    placeholder="e.g. Apex Tech Hub"
                                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-white/80 font-semibold mb-1">Seller / Owner</label>
                                    <select
                                        value={formData.seller_id}
                                        onChange={(e) => setFormData({...formData, seller_id: e.target.value})}
                                        className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value="" className="bg-gray-800">Select Owner</option>
                                        {sellers.map(s => (
                                            <option key={s.seller_id} value={s.seller_id} className="bg-gray-800 text-white">
                                                {s.full_name} (@{s.username})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-white/80 font-semibold mb-1">Business Type</label>
                                    <select
                                        value={formData.business_type}
                                        onChange={(e) => setFormData({...formData, business_type: e.target.value})}
                                        className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value="individual" className="bg-gray-800">Individual</option>
                                        <option value="registered_business" className="bg-gray-800">Registered Business</option>
                                        <option value="company" className="bg-gray-800">Company / Enterprise</option>
                                        <option value="retailer" className="bg-gray-800">Retailer</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 font-semibold mb-1">Store Address</label>
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    placeholder="Street, City, Postal Code"
                                    className="w-full px-3.5 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-white/80 font-semibold mb-1">Website URL</label>
                                    <input
                                        type="text"
                                        value={formData.website}
                                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                                        placeholder="https://..."
                                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-white/80 font-semibold mb-1">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value="active" className="bg-gray-800 text-green-300">Active</option>
                                        <option value="pending" className="bg-gray-800 text-yellow-300">Pending</option>
                                        <option value="suspended" className="bg-gray-800 text-red-300">Suspended</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 font-semibold mb-1">Store Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Describe this store, products, and services..."
                                    rows="3"
                                    className="w-full px-3.5 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                            <div className="flex gap-3 pt-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowFormModal(false)}
                                    className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 py-2.5 bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 text-white font-semibold rounded-xl text-sm shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {submitting ? (
                                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <FaCheck size={14} />
                                    )}
                                    {formMode === 'add' ? 'Create Store' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Store Products Modal */}
            {storeProductsModal && viewingStore && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setStoreProductsModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                            <div className="flex items-center gap-3">
                                <img 
                                    src={viewingStore.logo} 
                                    alt={viewingStore.name} 
                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100'; }}
                                    className="w-12 h-12 rounded-xl object-cover border border-white/20 bg-white" 
                                />
                                <div>
                                    <h3 className="text-xl font-bold text-white leading-tight">
                                        {viewingStore.name} Products
                                    </h3>
                                    <p className="text-white/60 text-xs">
                                        {storeProducts.length} product(s) registered under this store
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setStoreProductsModal(false)} className="text-white/60 hover:text-white">
                                <FaTimes size={18} />
                            </button>
                        </div>

                        {loadingProducts ? (
                            <div className="py-12 flex flex-col items-center justify-center text-white/60 gap-3">
                                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-pink-500"></div>
                                <p className="text-sm">Loading store inventory...</p>
                            </div>
                        ) : storeProducts.length === 0 ? (
                            <div className="py-12 text-center text-white/50">
                                <FaBoxOpen className="mx-auto text-4xl mb-2 text-white/20" />
                                <p className="font-semibold text-white/70">No products found in this store</p>
                                <p className="text-xs">The merchant has not added any products yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {storeProducts.map(prod => (
                                    <div key={prod.product_id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <img 
                                            src={prod.image?.startsWith('http') ? prod.image : `http://localhost:3000/uploads/${prod.image}`}
                                            alt={prod.title}
                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'; }}
                                            className="w-12 h-12 rounded-lg object-cover border border-white/10 flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white font-semibold text-sm truncate">{prod.title}</p>
                                            <p className="text-white/50 text-xs">{prod.category} • Stock: {prod.stock || 0}</p>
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
                                onClick={() => setStoreProductsModal(false)}
                                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete / Suspend Confirmation Modal */}
            {deleteConfirmStore && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                        <div className="flex items-center gap-3 text-red-400 mb-3">
                            <FaExclamationTriangle size={24} />
                            <h3 className="text-lg font-bold text-white">Delete or Suspend Store?</h3>
                        </div>
                        <p className="text-white/70 text-sm mb-3">
                            Are you sure you want to remove store <strong className="text-white">"{deleteConfirmStore.name}"</strong>?
                        </p>
                        {deleteConfirmStore.products > 0 && (
                            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs mb-4 leading-relaxed">
                                <strong>Safety Notice:</strong> This store currently has <strong>{deleteConfirmStore.products}</strong> products in the catalog. To protect order history and product integrity, deleting this store will mark it as <strong>Suspended</strong>.
                            </div>
                        )}
                        <div className="flex justify-end gap-3 mt-4">
                            <button 
                                onClick={() => setDeleteConfirmStore(null)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => handleDeleteStore(deleteConfirmStore.id)}
                                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm shadow flex items-center gap-2"
                            >
                                <FaTrash size={12} /> Confirm Action
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminStores;
