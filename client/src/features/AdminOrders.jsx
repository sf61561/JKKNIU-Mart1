import React, { useState, useEffect } from 'react';
import { 
    FaShoppingBag, 
    FaSearch, 
    FaFilter,
    FaEye,
    FaCheckCircle,
    FaTimesCircle,
    FaClock,
    FaTruck,
    FaHourglassHalf,
    FaBox,
    FaUser,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaSortUp,
    FaSortDown,
    FaSort,
    FaDownload,
    FaPrint,
    FaEdit,
    FaShippingFast,
    FaClipboardList,
    FaSync,
    FaTrash,
    FaCheck,
    FaTimes,
    FaStore,
    FaMoneyBillWave,
    FaExclamationTriangle
} from 'react-icons/fa';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterDate, setFilterDate] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [toast, setToast] = useState(null);
    const [deleteConfirmOrder, setDeleteConfirmOrder] = useState(null);
    const ordersPerPage = 10;

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    // Fetch orders from backend database
    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await fetch('http://localhost:3000/admin/orders');
            if (!res.ok) throw new Error('Failed to load orders from database');
            const data = await res.json();
            setOrders(data);
            setFilteredOrders(data);
        } catch (err) {
            console.error('Error fetching orders:', err);
            showToast('Failed to load orders: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Filter, search and sort
    useEffect(() => {
        let result = [...orders];

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(order => 
                order.orderCode?.toLowerCase().includes(term) ||
                String(order.id).includes(term) ||
                order.customer?.name?.toLowerCase().includes(term) ||
                order.customer?.email?.toLowerCase().includes(term) ||
                order.customer?.phone?.includes(term) ||
                order.store?.name?.toLowerCase().includes(term) ||
                order.items?.some(item => item.name?.toLowerCase().includes(term))
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(order => order.status === filterStatus);
        }

        if (filterDate !== 'all') {
            const now = new Date();
            result = result.filter(order => {
                if (!order.rawDate) return true;
                const orderDate = new Date(order.rawDate);
                const diffTime = Math.abs(now - orderDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                
                switch(filterDate) {
                    case 'today': return diffDays <= 1;
                    case 'week': return diffDays <= 7;
                    case 'month': return diffDays <= 30;
                    default: return true;
                }
            });
        }

        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'customer') {
                aVal = a.customer?.name || '';
                bVal = b.customer?.name || '';
            } else if (sortBy === 'total') {
                aVal = parseFloat(aVal) || 0;
                bVal = parseFloat(bVal) || 0;
            } else if (sortBy === 'date') {
                aVal = new Date(a.rawDate || a.date).getTime();
                bVal = new Date(b.rawDate || b.date).getTime();
            } else if (sortBy === 'id') {
                aVal = Number(a.id) || 0;
                bVal = Number(b.id) || 0;
            }
            
            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        setFilteredOrders(result);
        setCurrentPage(1);
    }, [searchTerm, filterStatus, filterDate, sortBy, sortOrder, orders]);

    // Handle status update
    const handleUpdateStatus = async (orderId, newStatus) => {
        try {
            setUpdatingId(orderId);
            const res = await fetch(`http://localhost:3000/admin/orders/${orderId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || 'Failed to update order status');
            }

            // Update in local state
            setOrders(prev => prev.map(o => {
                if (o.id === orderId) {
                    const updated = {
                        ...o,
                        status: newStatus,
                        paymentStatus: newStatus === 'delivered' ? 'paid' : o.paymentStatus
                    };
                    if (selectedOrder && selectedOrder.id === orderId) {
                        setSelectedOrder(updated);
                    }
                    return updated;
                }
                return o;
            }));

            showToast(`Order #${orderId} marked as ${newStatus}`);
        } catch (err) {
            console.error('Error updating status:', err);
            showToast(err.message, 'error');
        } finally {
            setUpdatingId(null);
        }
    };

    // Handle delete order
    const handleDeleteOrder = async (orderId) => {
        try {
            const res = await fetch(`http://localhost:3000/admin/orders/${orderId}`, {
                method: 'DELETE'
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || 'Failed to delete order');
            }

            setOrders(prev => prev.filter(o => o.id !== orderId));
            if (selectedOrder && selectedOrder.id === orderId) {
                setShowModal(false);
                setSelectedOrder(null);
            }
            setDeleteConfirmOrder(null);
            showToast(`Order #${orderId} deleted successfully`);
        } catch (err) {
            console.error('Error deleting order:', err);
            showToast(err.message, 'error');
        }
    };

    // Export CSV
    const handleExportCSV = () => {
        if (filteredOrders.length === 0) {
            showToast('No orders found to export', 'error');
            return;
        }

        const headers = ['Order ID', 'Order Code', 'Date', 'Customer Name', 'Username', 'Email', 'Phone', 'Store', 'Product', 'Quantity', 'Total (BDT)', 'Status', 'Payment Method', 'Payment Status', 'Shipping Address'];
        const csvRows = filteredOrders.map(o => [
            o.id,
            o.orderCode,
            `"${o.date}"`,
            `"${(o.customer?.name || '').replace(/"/g, '""')}"`,
            `"${(o.customer?.username || '').replace(/"/g, '""')}"`,
            `"${(o.customer?.email || '').replace(/"/g, '""')}"`,
            `"${(o.customer?.phone || '').replace(/"/g, '""')}"`,
            `"${(o.store?.name || '').replace(/"/g, '""')}"`,
            `"${(o.items?.[0]?.name || '').replace(/"/g, '""')}"`,
            o.items?.[0]?.quantity || 1,
            o.total,
            o.status,
            `"${o.paymentMethod || ''}"`,
            `"${o.paymentStatus || ''}"`,
            `"${(o.customer?.address || '').replace(/"/g, '""')}"`
        ]);

        const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...csvRows.map(r => r.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `jkkniu_mart_orders_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Orders exported to CSV successfully');
    };

    // Print Invoice / Order Sheet
    const handlePrintInvoice = (order = null) => {
        if (order) {
            setSelectedOrder(order);
            setShowModal(true);
        }
        setTimeout(() => {
            window.print();
        }, 300);
    };

    // Pagination
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage) || 1;

    const getStatusBadge = (status) => {
        const statusStyles = {
            pending: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
            processing: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
            shipped: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
            delivered: 'bg-green-500/20 text-green-300 border-green-500/50',
            cancelled: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status?.toLowerCase()] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusIcon = (status) => {
        switch(status?.toLowerCase()) {
            case 'pending': return <FaClock className="text-orange-400" />;
            case 'processing': return <FaHourglassHalf className="text-blue-400" />;
            case 'shipped': return <FaTruck className="text-purple-400" />;
            case 'delivered': return <FaCheckCircle className="text-green-400" />;
            case 'cancelled': return <FaTimesCircle className="text-red-400" />;
            default: return <FaClock className="text-gray-400" />;
        }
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

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        shipped: orders.filter(o => o.status === 'shipped').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        cancelled: orders.filter(o => o.status === 'cancelled').length,
        revenue: orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + (Number(o.total) || 0), 0)
    };

    if (loading && orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
                <p className="text-white/70 font-medium">Loading orders from database...</p>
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
                        <FaShoppingBag className="text-green-400" />
                        Order Management
                    </h1>
                    <p className="text-white/70">Track and manage all customer orders in real time from database</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button 
                        onClick={fetchOrders}
                        disabled={loading}
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-lg px-4 flex items-center gap-2"
                        title="Sync with database"
                    >
                        <FaSync className={loading ? 'animate-spin text-blue-400' : 'text-blue-400'} />
                        Sync
                    </button>
                    <button 
                        onClick={handleExportCSV}
                        className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-5 flex items-center gap-2"
                    >
                        <FaDownload />
                        Export CSV
                    </button>
                    <button 
                        onClick={() => handlePrintInvoice()}
                        className="btn bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-5 flex items-center gap-2"
                    >
                        <FaPrint />
                        Print Orders
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
                {[
                    { label: 'Total Orders', value: stats.total, icon: <FaShoppingBag />, gradient: 'from-blue-500 to-blue-700' },
                    { label: 'Pending', value: stats.pending, icon: <FaClock />, gradient: 'from-orange-500 to-orange-700' },
                    { label: 'Processing', value: stats.processing, icon: <FaHourglassHalf />, gradient: 'from-blue-400 to-blue-600' },
                    { label: 'Shipped', value: stats.shipped, icon: <FaTruck />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Delivered', value: stats.delivered, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Cancelled', value: stats.cancelled, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Total Revenue', value: `৳${stats.revenue.toLocaleString()}`, icon: <FaMoneyBillWave />, gradient: 'from-emerald-500 to-teal-700' }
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

            {/* Filters and Search */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search by order ID, customer name, email, product..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                                >
                                    <FaTimes />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Statuses ({orders.length})</option>
                            <option value="pending" className="bg-gray-800">Pending ({stats.pending})</option>
                            <option value="processing" className="bg-gray-800">Processing ({stats.processing})</option>
                            <option value="shipped" className="bg-gray-800">Shipped ({stats.shipped})</option>
                            <option value="delivered" className="bg-gray-800">Delivered ({stats.delivered})</option>
                            <option value="cancelled" className="bg-gray-800">Cancelled ({stats.cancelled})</option>
                        </select>
                    </div>

                    {/* Date Filter */}
                    <div>
                        <select
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Time</option>
                            <option value="today" className="bg-gray-800">Today</option>
                            <option value="week" className="bg-gray-800">This Week</option>
                            <option value="month" className="bg-gray-800">This Month</option>
                        </select>
                    </div>
                </div>

                {(searchTerm || filterStatus !== 'all' || filterDate !== 'all') && (
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-sm text-white/70">
                        <span>Showing {filteredOrders.length} matching orders</span>
                        <button
                            onClick={() => { setSearchTerm(''); setFilterStatus('all'); setFilterDate('all'); }}
                            className="text-green-400 hover:text-green-300 font-medium underline flex items-center gap-1"
                        >
                            <FaTimes size={12} /> Clear all filters
                        </button>
                    </div>
                )}
            </div>

            {/* Orders Table */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden w-full">
                <div className="overflow-x-auto w-full">
                    <table className="w-full min-w-[900px] border-collapse text-left">
                        <thead className="bg-white/10 border-b border-white/20">
                            <tr>
                                <th className="px-5 py-4 text-left">
                                    <button onClick={() => handleSort('id')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Order ID {getSortIcon('id')}
                                    </button>
                                </th>
                                <th className="px-5 py-4 text-left">
                                    <button onClick={() => handleSort('customer')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Customer {getSortIcon('customer')}
                                    </button>
                                </th>
                                <th className="px-5 py-4 text-left text-white font-semibold">Store / Product</th>
                                <th className="px-5 py-4 text-left">
                                    <button onClick={() => handleSort('total')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Total {getSortIcon('total')}
                                    </button>
                                </th>
                                <th className="px-5 py-4 text-left text-white font-semibold">Payment</th>
                                <th className="px-5 py-4 text-left">
                                    <button onClick={() => handleSort('status')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Status {getSortIcon('status')}
                                    </button>
                                </th>
                                <th className="px-5 py-4 text-left">
                                    <button onClick={() => handleSort('date')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Date {getSortIcon('date')}
                                    </button>
                                </th>
                                <th className="px-5 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {currentOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-6 py-12 text-center text-white/60">
                                        <FaShoppingBag className="mx-auto text-4xl mb-3 text-white/20" />
                                        <p className="text-lg font-semibold text-white/80">No orders found</p>
                                        <p className="text-sm">Try adjusting your filters or search keywords</p>
                                    </td>
                                </tr>
                            ) : (
                                currentOrders.map((order) => {
                                    const firstItem = order.items?.[0] || {};
                                    const isUpdating = updatingId === order.id;

                                    return (
                                        <tr 
                                            key={order.id}
                                            className="hover:bg-white/5 transition-all duration-300 group"
                                        >
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span className="text-white font-mono font-bold group-hover:text-green-300 transition-colors duration-300">
                                                        {order.orderCode}
                                                    </span>
                                                    <span className="text-white/40 text-xs font-mono">
                                                        #{order.id}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="max-w-[200px]">
                                                    <p className="text-white font-semibold truncate">{order.customer?.name}</p>
                                                    <p className="text-white/50 text-xs truncate">{order.customer?.email}</p>
                                                    <p className="text-white/40 text-xs truncate">{order.customer?.phone}</p>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img 
                                                        src={firstItem.image} 
                                                        alt={firstItem.name}
                                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'; }}
                                                        className="w-10 h-10 rounded-lg border border-white/20 object-cover shadow flex-shrink-0"
                                                    />
                                                    <div className="max-w-[200px]">
                                                        <p className="text-white text-sm font-medium truncate" title={firstItem.name}>
                                                            {firstItem.name}
                                                        </p>
                                                        <div className="flex items-center gap-2 text-xs text-white/50">
                                                            <span>Qty: {firstItem.quantity}</span>
                                                            <span>•</span>
                                                            <span className="text-purple-300 truncate max-w-[100px]">{order.store?.name}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <span className="text-green-400 font-bold text-base">
                                                    ৳{order.total?.toLocaleString()}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xs text-white/80 font-medium">
                                                        {order.paymentMethod}
                                                    </span>
                                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase w-fit ${
                                                        order.paymentStatus?.toLowerCase() === 'paid' 
                                                            ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                                                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                                    }`}>
                                                        {order.paymentStatus || 'unpaid'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                {/* Inline Status Dropdown */}
                                                <div className="relative inline-block">
                                                    <select
                                                        value={order.status}
                                                        disabled={isUpdating}
                                                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                                        className={`appearance-none cursor-pointer pl-7 pr-7 py-1.5 rounded-full text-xs font-semibold border ${getStatusBadge(order.status)} bg-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 disabled:opacity-50`}
                                                    >
                                                        <option value="pending" className="bg-gray-800 text-orange-300">Pending</option>
                                                        <option value="processing" className="bg-gray-800 text-blue-300">Processing</option>
                                                        <option value="shipped" className="bg-gray-800 text-purple-300">Shipped</option>
                                                        <option value="delivered" className="bg-gray-800 text-green-300">Delivered</option>
                                                        <option value="cancelled" className="bg-gray-800 text-red-300">Cancelled</option>
                                                    </select>
                                                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        {isUpdating ? (
                                                            <div className="w-3 h-3 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                                                        ) : (
                                                            getStatusIcon(order.status)
                                                        )}
                                                    </span>
                                                    <FaSort className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none text-[10px]" />
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <span className="text-white/70 text-xs font-medium">{order.date}</span>
                                            </td>
                                            <td className="px-5 py-4 whitespace-nowrap text-center">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <button 
                                                        onClick={() => handleViewOrder(order)}
                                                        className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="View Order Details"
                                                    >
                                                        <FaEye size={14} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handlePrintInvoice(order)}
                                                        className="p-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Print Invoice"
                                                    >
                                                        <FaPrint size={14} />
                                                    </button>
                                                    <button 
                                                        onClick={() => setDeleteConfirmOrder(order)}
                                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Delete Order"
                                                    >
                                                        <FaTrash size={14} />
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

                {/* Pagination */}
                <div className="flex items-center justify-between flex-wrap gap-4 px-6 py-4 bg-white/5 border-t border-white/10">
                    <div className="text-white/70 text-sm">
                        Showing {filteredOrders.length > 0 ? indexOfFirstOrder + 1 : 0} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} orders
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-all duration-300"
                        >
                            Previous
                        </button>
                        {[...Array(totalPages)].map((_, i) => {
                            const pageNum = i + 1;
                            if (totalPages > 6 && Math.abs(pageNum - currentPage) > 2 && pageNum !== 1 && pageNum !== totalPages) {
                                return null;
                            }
                            return (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                                        currentPage === pageNum
                                            ? 'bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg'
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
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-all duration-300"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Order Detail Modal */}
            {showModal && selectedOrder && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-slate-900/95 border border-white/20 rounded-2xl p-6 max-w-3xl w-full shadow-2xl transform transition-all duration-300 max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl text-white shadow-lg">
                                    <FaClipboardList size={22} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                        Order {selectedOrder.orderCode}
                                    </h2>
                                    <p className="text-white/60 text-xs">
                                        Database Order ID: #{selectedOrder.id} • Placed on {selectedOrder.date}
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setShowModal(false)} 
                                className="text-white/50 hover:text-white p-2 hover:bg-white/10 rounded-lg text-2xl leading-none transition-colors duration-200"
                            >
                                <FaTimes size={20} />
                            </button>
                        </div>

                        {/* Order Status Stepper */}
                        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-white font-semibold flex items-center gap-2 text-sm">
                                    <FaShippingFast className="text-blue-400" />
                                    Order Lifecycle & Fulfillment
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-white/50">Change Status:</span>
                                    <select
                                        value={selectedOrder.status}
                                        onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                                        className={`px-3 py-1 rounded-lg text-xs font-bold border ${getStatusBadge(selectedOrder.status)} bg-slate-800 text-white focus:outline-none`}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="processing">Processing</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>

                            {selectedOrder.status === 'cancelled' ? (
                                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-300">
                                    <FaTimesCircle size={24} className="text-red-400" />
                                    <div>
                                        <p className="font-bold">This order has been cancelled.</p>
                                        <p className="text-xs text-red-300/80">No further shipping updates are required.</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-4 gap-2 pt-2">
                                    {['pending', 'processing', 'shipped', 'delivered'].map((step, idx) => {
                                        const steps = ['pending', 'processing', 'shipped', 'delivered'];
                                        const currentStepIdx = steps.indexOf(selectedOrder.status);
                                        const isCompleted = currentStepIdx >= idx;
                                        const isCurrent = selectedOrder.status === step;

                                        return (
                                            <div 
                                                key={step} 
                                                onClick={() => handleUpdateStatus(selectedOrder.id, step)}
                                                className={`cursor-pointer p-2.5 rounded-lg border text-center transition-all duration-300 hover:scale-105 ${
                                                    isCurrent
                                                        ? 'bg-gradient-to-br from-green-500 to-green-700 text-white border-green-400 shadow-lg'
                                                        : isCompleted
                                                        ? 'bg-green-500/20 text-green-300 border-green-500/40'
                                                        : 'bg-white/5 text-white/40 border-white/10 hover:border-white/30'
                                                }`}
                                            >
                                                <div className="flex justify-center mb-1 text-base">
                                                    {getStatusIcon(step)}
                                                </div>
                                                <p className="text-xs font-bold capitalize">{step}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {selectedOrder.trackingNumber && (
                                <div className="mt-3 p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-between text-xs text-blue-300">
                                    <span className="flex items-center gap-1.5">
                                        <FaTruck />
                                        Tracking Number: <strong className="font-mono text-white">{selectedOrder.trackingNumber}</strong>
                                    </span>
                                    <span className="text-white/60">Assigned Courier</span>
                                </div>
                            )}
                        </div>

                        {/* Customer & Order Summary Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            {/* Customer Information */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                <h3 className="text-white font-semibold mb-3 flex items-center gap-2 text-sm border-b border-white/10 pb-2">
                                    <FaUser className="text-blue-400" />
                                    Customer & Delivery Details
                                </h3>
                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center justify-between text-white/90">
                                        <span className="text-white/50">Full Name:</span>
                                        <span className="font-semibold text-white">{selectedOrder.customer?.name}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-white/90">
                                        <span className="text-white/50">Username:</span>
                                        <span className="font-mono text-green-300">@{selectedOrder.customer?.username}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-white/90">
                                        <span className="text-white/50">Email:</span>
                                        <a href={`mailto:${selectedOrder.customer?.email}`} className="text-blue-300 hover:underline">
                                            {selectedOrder.customer?.email}
                                        </a>
                                    </div>
                                    <div className="flex items-center justify-between text-white/90">
                                        <span className="text-white/50">Phone:</span>
                                        <a href={`tel:${selectedOrder.customer?.phone}`} className="text-green-300 hover:underline font-mono">
                                            {selectedOrder.customer?.phone}
                                        </a>
                                    </div>
                                    <div className="pt-2 border-t border-white/10">
                                        <span className="text-white/50 block mb-1">Shipping Address:</span>
                                        <p className="text-white/90 bg-white/5 p-2 rounded border border-white/10 leading-relaxed">
                                            {selectedOrder.customer?.address}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Order & Payment Summary */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                <h3 className="text-white font-semibold mb-3 flex items-center gap-2 text-sm border-b border-white/10 pb-2">
                                    <FaStore className="text-purple-400" />
                                    Store & Payment Details
                                </h3>
                                <div className="space-y-2.5 text-xs">
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/50">Merchant Store:</span>
                                        <span className="font-bold text-purple-300">{selectedOrder.store?.name}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/50">Payment Method:</span>
                                        <span className="font-semibold text-white">{selectedOrder.paymentMethod}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/50">Payment Status:</span>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                            selectedOrder.paymentStatus?.toLowerCase() === 'paid'
                                                ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                        }`}>
                                            {selectedOrder.paymentStatus || 'unpaid'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/50">Order Date:</span>
                                        <span className="text-white">{selectedOrder.date}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-white/50">Current Status:</span>
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold border ${getStatusBadge(selectedOrder.status)} capitalize text-[11px]`}>
                                            {getStatusIcon(selectedOrder.status)}
                                            {selectedOrder.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="p-4 bg-white/5 rounded-xl border border-white/10 mb-6">
                            <h3 className="text-white font-semibold mb-3 flex items-center justify-between text-sm">
                                <span className="flex items-center gap-2">
                                    <FaBox className="text-yellow-400" />
                                    Order Items ({selectedOrder.items?.length || 0})
                                </span>
                                <span className="text-xs text-white/50 font-normal">Database Item ID #{selectedOrder.items?.[0]?.product_id}</span>
                            </h3>
                            <div className="space-y-3">
                                {selectedOrder.items?.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg border border-white/10">
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'; }}
                                            className="w-16 h-16 object-cover rounded-lg shadow-md border border-white/20 flex-shrink-0" 
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                                            <p className="text-white/50 text-xs mt-0.5">Product ID: {item.product_id}</p>
                                            <p className="text-white/60 text-xs mt-1">Quantity: <strong className="text-white font-bold">{item.quantity}</strong> × ৳{Number(item.price)?.toLocaleString()}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-green-400 font-bold text-base">৳{(Number(item.price) * Number(item.quantity))?.toLocaleString()}</p>
                                            <p className="text-white/40 text-[10px]">Total Item Price</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center">
                                <div>
                                    <span className="text-white/60 text-xs block">Grand Total:</span>
                                    <span className="text-white text-xs">Inclusive of applicable taxes</span>
                                </div>
                                <span className="text-2xl font-bold text-green-400">৳{selectedOrder.total?.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Modal Action Buttons */}
                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 flex-wrap">
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => handlePrintInvoice(selectedOrder)}
                                    className="btn bg-purple-600 hover:bg-purple-700 text-white text-sm border-none shadow-md px-4 flex items-center gap-2"
                                >
                                    <FaPrint /> Print Invoice
                                </button>
                                <button 
                                    onClick={() => setDeleteConfirmOrder(selectedOrder)}
                                    className="btn bg-red-600/80 hover:bg-red-700 text-white text-sm border-none shadow-md px-4 flex items-center gap-2"
                                >
                                    <FaTrash /> Delete Order
                                </button>
                            </div>
                            <button 
                                onClick={() => setShowModal(false)}
                                className="btn bg-white/10 hover:bg-white/20 text-white text-sm border border-white/20 px-6"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirmOrder && (
                <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                        <div className="flex items-center gap-3 text-red-400 mb-4">
                            <FaExclamationTriangle size={24} />
                            <h3 className="text-xl font-bold text-white">Delete Order?</h3>
                        </div>
                        <p className="text-white/70 text-sm mb-6">
                            Are you sure you want to permanently delete order <strong className="text-white">{deleteConfirmOrder.orderCode}</strong> (#{deleteConfirmOrder.id}) placed by <strong className="text-white">{deleteConfirmOrder.customer?.name}</strong>? This action cannot be undone.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button 
                                onClick={() => setDeleteConfirmOrder(null)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => handleDeleteOrder(deleteConfirmOrder.id)}
                                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm shadow-lg flex items-center gap-2"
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

export default AdminOrders;
