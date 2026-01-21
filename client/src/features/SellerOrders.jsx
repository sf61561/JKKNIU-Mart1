import React, { useState, useEffect, useContext, use } from 'react';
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
    FaDollarSign,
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
    FaChartLine,
    FaExclamationCircle
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const SellerOrders = () => {
    const {user} = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterDate, setFilterDate] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [updateStatus, setUpdateStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [prices,setPrices] = useState();
    const ordersPerPage = 10;

    useEffect(() => {
        setTimeout(() => {
            fetch(`http://localhost:3000/seller/orders/seller_id/${user?.seller_id}`)
            .then(res => res.json())
            .then(data => {
                setOrders(data);
                setFilteredOrders(data);
                setLoading(false);
            });
        }, 100);
    }, [user]);
    useEffect(() => {
        setTimeout(() => {
        fetch(`http://localhost:3000/seller/${user?.seller_id}/store/price`)
        .then(res => res.json())
        .then(data => {
            setPrices(data);
            setLoading(false);
        });}, 100);
    }, [user]);
    console.log(prices,orders);
    useEffect(() => {
        let result = orders;

        if (searchTerm) {
            result = result.filter(order => 
                order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(order => order.status === filterStatus);
        }

        if (filterDate !== 'all') {
            const now = new Date();
            result = result.filter(order => {
                const orderDate = new Date(order.date);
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
            
            if (sortBy === 'total') {
                aVal = parseFloat(aVal);
                bVal = parseFloat(bVal);
            } else if (sortBy === 'date') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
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
    const calculateTotalRevenue = () => {
        return orders.reduce((total, order) => {
            if (order.order_status !== 'delivered') return total;
            const price = prices?.find(p => p.product_id === order.product_id);
            if (!price) return total;
            return total + price.selling_price * order.quantity;
        }, 0);
    };
    console.log(calculateTotalRevenue());
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

    const getStatusBadge = (status) => {
        const statusStyles = {
            pending: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
            processing: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
            shipped: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
            delivered: 'bg-green-500/20 text-green-300 border-green-500/50',
            cancelled: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusIcon = (status) => {
        switch(status) {
            case 'pending': return <FaClock className="text-orange-400" />;
            case 'processing': return <FaHourglassHalf className="text-blue-400" />;
            case 'shipped': return <FaTruck className="text-purple-400" />;
            case 'delivered': return <FaCheckCircle className="text-green-400" />;
            case 'cancelled': return <FaTimesCircle className="text-red-400" />;
            default: return null;
        }
    };

    const getStatusLabel = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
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

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    const handleUpdateOrder = (order) => {
        setSelectedOrder(order);
        setUpdateStatus(order.order_status);
        setShowUpdateModal(true);
    };

    const handleStatusChange = (orderId, newStatus) => {
        setOrders(prev => prev.map(order => 
            order.id === orderId ? { ...order, order_status: newStatus } : order
        ));
        alert(`Order ${orderId} status updated to ${newStatus}`);
    };

    const handleUpdateSubmit = () => {
        if (!updateStatus || updateStatus === selectedOrder.order_status) {
            alert('Please select a different status');
            return;
        }
        
        // Update order status in backend
        fetch(`http://localhost:3000/seller/orders/${selectedOrder.id}/status`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body:{ 
                status: updateStatus 
            },
            credentials: 'include'
        })
        .then(res => res.json())
        .then(data => {
            handleStatusChange(selectedOrder.id, updateStatus);
            setShowUpdateModal(false);
            setSelectedOrder(null);
            setUpdateStatus('');
        })
        .catch(error => {
            console.error('Error updating order status:', error);
            alert('Failed to update order status');
        });
    };

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.order_status === 'pending').length,
        processing: orders.filter(o => o.order_status === 'processing').length,
        shipped: orders.filter(o => o.order_status === 'shipped').length,
        delivered: orders.filter(o => o.order_status === 'delivered').length,
        cancelled: orders.filter(o => o.order_status === 'cancelled').length,
        revenue: orders.filter(o => o.order_status !== 'cancelled').reduce((sum, o) => sum + o.total_price, 0)
    };
    console.log(selectedOrder);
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
                        <FaShoppingBag className="text-emerald-400" />
                        My Orders
                    </h1>
                    <p className="text-white/70">Manage and fulfill your customer orders</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                        <FaDownload className="mr-2" />
                        Export
                    </button>
                    <button className="btn bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                        <FaPrint className="mr-2" />
                        Print
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {[
                    { label: 'Total Orders', value: stats.total, icon: <FaShoppingBag />, gradient: 'from-emerald-500 to-emerald-700' },
                    { label: 'Pending', value: stats.pending, icon: <FaClock />, gradient: 'from-orange-500 to-orange-700', action: true },
                    { label: 'Processing', value: stats.processing, icon: <FaHourglassHalf />, gradient: 'from-blue-400 to-blue-600' },
                    { label: 'Shipped', value: stats.shipped, icon: <FaTruck />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Delivered', value: stats.delivered, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Cancelled', value: stats.cancelled, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Revenue', value: `৳${calculateTotalRevenue()}`, icon: <FaDollarSign />, gradient: 'from-yellow-500 to-yellow-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className={`bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 relative ${stat.action ? 'cursor-pointer' : ''}`}
                    >
                        {stat.action && stat.value > 0 && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                                <FaExclamationCircle className="text-white text-xs" />
                            </div>
                        )}
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">{stat.value}</h3>
                        <p className="text-white/60 text-xs">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Pending Orders Alert */}
            {stats.pending > 0 && (
                <div className="bg-orange-500/20 border border-orange-500/50 rounded-xl p-4 flex items-center gap-3">
                    <FaExclamationCircle className="text-orange-400 text-2xl" />
                    <div>
                        <p className="text-orange-300 font-semibold">Action Required!</p>
                        <p className="text-orange-200 text-sm">You have {stats.pending} pending order{stats.pending > 1 ? 's' : ''} waiting for confirmation.</p>
                    </div>
                </div>
            )}

            {/* Filters and Search */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search by order ID, customer name, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Status</option>
                            <option value="pending" className="bg-gray-800">Pending</option>
                            <option value="processing" className="bg-gray-800">Processing</option>
                            <option value="shipped" className="bg-gray-800">Shipped</option>
                            <option value="delivered" className="bg-gray-800">Delivered</option>
                            <option value="cancelled" className="bg-gray-800">Cancelled</option>
                        </select>
                    </div>

                    {/* Date Filter */}
                    <div>
                        <select
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Time</option>
                            <option value="today" className="bg-gray-800">Today</option>
                            <option value="week" className="bg-gray-800">This Week</option>
                            <option value="month" className="bg-gray-800">This Month</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/10 border-b border-white/20">
                            <tr>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('id')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                        Order ID {getSortIcon('id')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('customer')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                        Customer {getSortIcon('customer')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('total')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                        Total {getSortIcon('total')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Payment</th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('status')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                        Status {getSortIcon('status')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('date')} className="flex items-center gap-2 text-white font-semibold hover:text-emerald-300 transition-colors duration-300">
                                        Date {getSortIcon('date')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentOrders.map((order) => (
                                <tr 
                                    key={order.id}
                                    className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                                >
                                    <td className="px-6 py-4">
                                        <p className="text-emerald-400 font-bold">{order.id}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-white font-semibold">{order.full_name}</p>
                                            <p className="text-white/60 text-xs">{order.phone}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-white font-bold text-lg">৳{order.total_price}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-white/70 text-sm">{order.payment_option}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusBadge(order.status)}`}>
                                            {getStatusIcon(order.order_status)}
                                            {getStatusLabel(order.order_status)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-white/70 text-sm">{order.ordered_date.split('T')[0]}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handleViewOrder(order)}
                                                className="p-2 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="View Details"
                                            >
                                                <FaEye />
                                            </button>
                                            {order.order_status !== 'cancelled' && order.order_status !== 'delivered' && (
                                                <button 
                                                    onClick={() => handleUpdateOrder(order)}
                                                    className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                    title="Update Status"
                                                >
                                                    <FaEdit />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                        <p className="text-white/70 text-sm">
                            Showing {indexOfFirstOrder + 1} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} orders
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

            {/* Order Detail Modal */}
            {showModal && selectedOrder && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl max-w-3xl w-full p-6 shadow-2xl my-8" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">Order Details</h2>
                                <p className="text-emerald-400 font-semibold">{selectedOrder.id}</p>
                            </div>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white transition-colors">
                                <FaTimesCircle size={28} />
                            </button>
                        </div>

                        {/* Order Status & Date */}
                        <div className="flex items-center justify-between mb-6 p-4 bg-white/5 rounded-xl">
                            <div>
                                <p className="text-white/60 text-sm mb-1">Status</p>
                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusBadge(selectedOrder.order_status)}`}>
                                    {getStatusIcon(selectedOrder.order_status)}
                                    {getStatusLabel(selectedOrder.order_status)}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-white/60 text-sm mb-1">Order Date</p>
                                <p className="text-white font-semibold">{selectedOrder.ordered_date.split('T')[0]}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Customer Information */}
                            <div className="bg-white/5 rounded-xl p-4">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <FaUser className="text-emerald-400" />
                                    Customer Information
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Name</p>
                                        <p className="text-white font-semibold">{selectedOrder.full_name}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Phone</p>
                                        <p className="text-white">{selectedOrder.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Delivery Address</p>
                                        <p className="text-white">{selectedOrder.street_address}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Information */}
                            <div className="bg-white/5 rounded-xl p-4">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <FaDollarSign className="text-yellow-400" />
                                    Payment Information
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Payment Method</p>
                                        <p className="text-white font-semibold">{selectedOrder.payment_option}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/60 text-xs mb-1">Order Total</p>
                                        <p className="text-emerald-400 font-bold text-2xl">${selectedOrder.total_price.toFixed(2)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="bg-white/5 rounded-xl p-4 mb-6">
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <FaBox className="text-purple-400" />
                                Order Item
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                                    <img src={selectedOrder.image} alt={selectedOrder.title} className="w-16 h-16 object-cover rounded-lg" />
                                    <div className="flex-1">
                                        <p className="text-white font-semibold">{selectedOrder.title}</p>
                                        <p className="text-white/60 text-sm">Quantity: {selectedOrder.quantity}</p>
                                    </div>
                                    <p className="text-white font-bold">${(selectedOrder.price * selectedOrder.quantity).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        {selectedOrder.order_status !== 'cancelled' && selectedOrder.order_status !== 'delivered' && (
                            <div className="flex gap-3">
                                {selectedOrder.order_status === 'pending' && (
                                    <>
                                        <button 
                                            onClick={() => handleStatusChange(selectedOrder.id, 'processing')}
                                            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <FaCheckCircle /> Confirm Order
                                        </button>
                                        <button 
                                            onClick={() => handleStatusChange(selectedOrder.id, 'cancelled')}
                                            className="flex-1 bg-red-500/20 hover:bg-red-500/40 text-red-300 font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                                        >
                                            <FaTimesCircle /> Cancel
                                        </button>
                                    </>
                                )}
                                {selectedOrder.order_status === 'processing' && (
                                    <button 
                                        onClick={() => handleStatusChange(selectedOrder.id, 'shipped')}
                                        className="flex-1 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <FaTruck /> Mark as Shipped
                                    </button>
                                )}
                                {selectedOrder.order_status === 'shipped' && (
                                    <button 
                                        onClick={() => handleStatusChange(selectedOrder.id, 'delivered')}
                                        className="flex-1 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <FaCheckCircle /> Mark as Delivered
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Update Status Modal */}
            {showUpdateModal && selectedOrder && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowUpdateModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-1">Update Order Status</h2>
                                <p className="text-emerald-400 font-semibold">{selectedOrder.id}</p>
                            </div>
                            <button onClick={() => setShowUpdateModal(false)} className="text-white/70 hover:text-white transition-colors">
                                <FaTimesCircle size={28} />
                            </button>
                        </div>

                        {/* Current Status */}
                        <div className="mb-6 p-4 bg-white/5 rounded-xl">
                            <p className="text-white/60 text-sm mb-2">Current Status</p>
                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusBadge(selectedOrder.order_status)}`}>
                                {getStatusIcon(selectedOrder.order_status)}
                                {getStatusLabel(selectedOrder.order_status)}
                            </span>
                        </div>

                        {/* Order Info */}
                        <div className="mb-6 p-4 bg-white/5 rounded-xl">
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-white/60 text-sm">Customer</span>
                                    <span className="text-white font-semibold">{selectedOrder.full_name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/60 text-sm">Total Amount</span>
                                    <span className="text-emerald-400 font-bold">৳{selectedOrder.total_price}</span>
                                </div>
                            </div>
                        </div>

                        {/* Status Selection */}
                        <div className="mb-6">
                            <label className="block text-white font-semibold mb-3">Select New Status</label>
                            <div className="space-y-2">
                                {selectedOrder.order_status === 'pending' && (
                                    <>
                                        <label className="flex items-center p-3 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-all duration-300 border border-white/20">
                                            <input
                                                type="radio"
                                                name="status"
                                                value="processing"
                                                checked={updateStatus === 'processing'}
                                                onChange={(e) => setUpdateStatus(e.target.value)}
                                                className="mr-3"
                                            />
                                            <FaHourglassHalf className="text-blue-400 mr-2" />
                                            <span className="text-white">Processing</span>
                                        </label>
                                        <label className="flex items-center p-3 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-all duration-300 border border-white/20">
                                            <input
                                                type="radio"
                                                name="status"
                                                value="cancelled"
                                                checked={updateStatus === 'cancelled'}
                                                onChange={(e) => setUpdateStatus(e.target.value)}
                                                className="mr-3"
                                            />
                                            <FaTimesCircle className="text-red-400 mr-2" />
                                            <span className="text-white">Cancelled</span>
                                        </label>
                                    </>
                                )}
                                {selectedOrder.order_status === 'processing' && (
                                    <label className="flex items-center p-3 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-all duration-300 border border-white/20">
                                        <input
                                            type="radio"
                                            name="status"
                                            value="shipped"
                                            checked={updateStatus === 'shipped'}
                                            onChange={(e) => setUpdateStatus(e.target.value)}
                                            className="mr-3"
                                        />
                                        <FaTruck className="text-purple-400 mr-2" />
                                        <span className="text-white">Shipped</span>
                                    </label>
                                )}
                                {selectedOrder.order_status === 'shipped' && (
                                    <label className="flex items-center p-3 bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-all duration-300 border border-white/20">
                                        <input
                                            type="radio"
                                            name="status"
                                            value="delivered"
                                            checked={updateStatus === 'delivered'}
                                            onChange={(e) => setUpdateStatus(e.target.value)}
                                            className="mr-3"
                                        />
                                        <FaCheckCircle className="text-green-400 mr-2" />
                                        <span className="text-white">Delivered</span>
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowUpdateModal(false)}
                                className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-lg transition-all duration-300"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleUpdateSubmit}
                                disabled={!updateStatus || updateStatus === selectedOrder.order_status}
                                className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <FaCheckCircle /> Update Status
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SellerOrders;