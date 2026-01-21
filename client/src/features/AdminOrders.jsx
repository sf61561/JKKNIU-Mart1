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
    FaClipboardList,
    FaChartLine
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
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 10;

    // Fetch orders
    useEffect(() => {
        setTimeout(() => {
            const mockOrders = [
                { 
                    id: 'ORD-001', 
                    customer: { name: 'John Doe', email: 'john@example.com', phone: '+1234567890', address: '123 Main St, NYC, NY 10001' },
                    items: [
                        { name: 'Wireless Headphones', quantity: 1, price: 49.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200' },
                        { name: 'Phone Case', quantity: 2, price: 15.99, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=200' }
                    ],
                    total: 81.97, 
                    status: 'delivered', 
                    date: '2026-01-14 10:30 AM',
                    paymentMethod: 'Credit Card'
                },
                { 
                    id: 'ORD-002', 
                    customer: { name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', address: '456 Oak Ave, LA, CA 90001' },
                    items: [
                        { name: 'Smart Watch Pro', quantity: 1, price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200' }
                    ],
                    total: 199.99, 
                    status: 'shipped', 
                    date: '2026-01-14 09:15 AM',
                    paymentMethod: 'PayPal',
                    trackingNumber: 'TRK123456789'
                },
                { 
                    id: 'ORD-003', 
                    customer: { name: 'Mike Johnson', email: 'mike@example.com', phone: '+1234567892', address: '789 Pine Rd, Chicago, IL 60601' },
                    items: [
                        { name: 'Cotton T-Shirt', quantity: 3, price: 24.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200' }
                    ],
                    total: 74.97, 
                    status: 'processing', 
                    date: '2026-01-14 08:45 AM',
                    paymentMethod: 'Credit Card'
                },
                { 
                    id: 'ORD-004', 
                    customer: { name: 'Sarah Williams', email: 'sarah@example.com', phone: '+1234567893', address: '321 Elm St, Boston, MA 02101' },
                    items: [
                        { name: 'Running Shoes', quantity: 1, price: 79.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200' },
                        { name: 'Sports Socks', quantity: 3, price: 9.99, image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=200' }
                    ],
                    total: 109.96, 
                    status: 'pending', 
                    date: '2026-01-14 07:20 AM',
                    paymentMethod: 'Cash on Delivery'
                },
                { 
                    id: 'ORD-005', 
                    customer: { name: 'Tom Brown', email: 'tom@example.com', phone: '+1234567894', address: '654 Maple Dr, Miami, FL 33101' },
                    items: [
                        { name: 'Bluetooth Speaker', quantity: 2, price: 39.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200' }
                    ],
                    total: 79.98, 
                    status: 'cancelled', 
                    date: '2026-01-13 11:30 PM',
                    paymentMethod: 'Credit Card'
                },
                { 
                    id: 'ORD-006', 
                    customer: { name: 'Emily Davis', email: 'emily@example.com', phone: '+1234567895', address: '987 Birch Ln, Seattle, WA 98101' },
                    items: [
                        { name: 'Laptop Stand', quantity: 1, price: 34.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200' }
                    ],
                    total: 34.99, 
                    status: 'delivered', 
                    date: '2026-01-13 06:15 PM',
                    paymentMethod: 'Credit Card'
                },
                { 
                    id: 'ORD-007', 
                    customer: { name: 'David Wilson', email: 'david@example.com', phone: '+1234567896', address: '147 Cedar Ave, Denver, CO 80201' },
                    items: [
                        { name: 'Yoga Mat', quantity: 1, price: 29.99, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200' },
                        { name: 'Water Bottle', quantity: 1, price: 19.99, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200' }
                    ],
                    total: 49.98, 
                    status: 'processing', 
                    date: '2026-01-13 03:45 PM',
                    paymentMethod: 'PayPal'
                },
                { 
                    id: 'ORD-008', 
                    customer: { name: 'Lisa Anderson', email: 'lisa@example.com', phone: '+1234567897', address: '258 Spruce St, Austin, TX 78701' },
                    items: [
                        { name: 'Wireless Mouse', quantity: 1, price: 59.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200' }
                    ],
                    total: 59.99, 
                    status: 'shipped', 
                    date: '2026-01-13 12:30 PM',
                    paymentMethod: 'Credit Card',
                    trackingNumber: 'TRK987654321'
                },
            ];
            setOrders(mockOrders);
            setFilteredOrders(mockOrders);
            setLoading(false);
        }, 1000);
    }, []);

    // Filter and search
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

    // Pagination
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
        revenue: orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0)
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
                        <FaShoppingBag className="text-green-400" />
                        Order Management
                    </h1>
                    <p className="text-white/70">Track and manage all customer orders</p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
                {[
                    { label: 'Total Orders', value: stats.total, icon: <FaShoppingBag />, gradient: 'from-blue-500 to-blue-700' },
                    { label: 'Pending', value: stats.pending, icon: <FaClock />, gradient: 'from-orange-500 to-orange-700' },
                    { label: 'Processing', value: stats.processing, icon: <FaHourglassHalf />, gradient: 'from-blue-400 to-blue-600' },
                    { label: 'Shipped', value: stats.shipped, icon: <FaTruck />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Delivered', value: stats.delivered, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Cancelled', value: stats.cancelled, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' },
                    { label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, icon: <FaDollarSign />, gradient: 'from-yellow-500 to-yellow-700' }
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
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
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
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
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
                                    <button onClick={() => handleSort('id')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Order ID {getSortIcon('id')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('customer')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Customer {getSortIcon('customer')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Items</th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('total')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Total {getSortIcon('total')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('status')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
                                        Status {getSortIcon('status')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('date')} className="flex items-center gap-2 text-white font-semibold hover:text-green-300 transition-colors duration-300">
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
                                        <span className="text-white font-mono font-bold group-hover:text-green-300 transition-colors duration-300">
                                            {order.id}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-white font-semibold">{order.customer.name}</p>
                                            <p className="text-white/50 text-xs">{order.customer.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex -space-x-2">
                                            {order.items.slice(0, 3).map((item, idx) => (
                                                <img 
                                                    key={idx}
                                                    src={item.image} 
                                                    alt={item.name}
                                                    className="w-8 h-8 rounded-full border-2 border-white/20 object-cover"
                                                    title={item.name}
                                                />
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="w-8 h-8 rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center text-white text-xs font-bold">
                                                    +{order.items.length - 3}
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-white font-bold text-lg">${order.total.toFixed(2)}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(order.status)} capitalize`}>
                                            {getStatusIcon(order.status)}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-white/70 text-sm">{order.date}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handleViewOrder(order)}
                                                className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="View Details"
                                            >
                                                <FaEye />
                                            </button>
                                            <button 
                                                className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="Update Status"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button 
                                                className="p-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="Print Invoice"
                                            >
                                                <FaPrint />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-t border-white/10">
                    <div className="text-white/70 text-sm">
                        Showing {indexOfFirstOrder + 1} to {Math.min(indexOfLastOrder, filteredOrders.length)} of {filteredOrders.length} orders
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
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Order Detail Modal */}
            {showModal && selectedOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-4xl w-full shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaClipboardList className="text-green-400" />
                                Order Details - {selectedOrder.id}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-3xl transition-colors duration-300">×</button>
                        </div>

                        {/* Order Status Timeline */}
                        <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <FaShippingFast className="text-blue-400" />
                                Order Status
                            </h3>
                            <div className="flex items-center justify-between">
                                {['pending', 'processing', 'shipped', 'delivered'].map((status, idx) => (
                                    <div key={status} className="flex items-center">
                                        <div className={`flex flex-col items-center ${idx < 3 ? 'flex-1' : ''}`}>
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                                                selectedOrder.status === status || 
                                                (status === 'pending' && ['processing', 'shipped', 'delivered'].includes(selectedOrder.status)) ||
                                                (status === 'processing' && ['shipped', 'delivered'].includes(selectedOrder.status)) ||
                                                (status === 'shipped' && selectedOrder.status === 'delivered')
                                                    ? 'bg-gradient-to-br from-green-500 to-green-700 text-white shadow-lg'
                                                    : 'bg-white/10 text-white/50'
                                            }`}>
                                                {getStatusIcon(status)}
                                            </div>
                                            <span className="text-white/70 text-xs mt-2 capitalize">{status}</span>
                                        </div>
                                        {idx < 3 && (
                                            <div className={`flex-1 h-1 mx-2 ${
                                                (status === 'pending' && ['processing', 'shipped', 'delivered'].includes(selectedOrder.status)) ||
                                                (status === 'processing' && ['shipped', 'delivered'].includes(selectedOrder.status)) ||
                                                (status === 'shipped' && selectedOrder.status === 'delivered')
                                                    ? 'bg-gradient-to-r from-green-500 to-green-700'
                                                    : 'bg-white/10'
                                            }`}></div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {selectedOrder.trackingNumber && (
                                <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                                    <p className="text-blue-300 text-sm">
                                        <FaTruck className="inline mr-2" />
                                        Tracking Number: <span className="font-mono font-bold">{selectedOrder.trackingNumber}</span>
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Customer Information */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                                    <FaUser className="text-purple-400" />
                                    Customer Information
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-white/80">
                                        <FaUser className="text-blue-400" size={14} />
                                        <span className="text-sm">{selectedOrder.customer.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-white/80">
                                        <FaEnvelope className="text-green-400" size={14} />
                                        <span className="text-sm">{selectedOrder.customer.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-white/80">
                                        <FaPhone className="text-purple-400" size={14} />
                                        <span className="text-sm">{selectedOrder.customer.phone}</span>
                                    </div>
                                    <div className="flex items-start gap-2 text-white/80">
                                        <FaMapMarkerAlt className="text-red-400 mt-1" size={14} />
                                        <span className="text-sm">{selectedOrder.customer.address}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                                    <FaBox className="text-orange-400" />
                                    Order Summary
                                </h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-white/80 text-sm">
                                        <span>Order ID:</span>
                                        <span className="font-mono font-bold">{selectedOrder.id}</span>
                                    </div>
                                    <div className="flex justify-between text-white/80 text-sm">
                                        <span className="flex items-center gap-1">
                                            <FaCalendarAlt size={12} /> Date:
                                        </span>
                                        <span>{selectedOrder.date}</span>
                                    </div>
                                    <div className="flex justify-between text-white/80 text-sm">
                                        <span>Payment Method:</span>
                                        <span className="font-semibold">{selectedOrder.paymentMethod}</span>
                                    </div>
                                    <div className="flex justify-between text-white/80 text-sm">
                                        <span>Status:</span>
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(selectedOrder.status)} capitalize`}>
                                            {getStatusIcon(selectedOrder.status)}
                                            {selectedOrder.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="p-4 bg-white/5 rounded-xl border border-white/10 mb-6">
                            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <FaBox className="text-yellow-400" />
                                Order Items ({selectedOrder.items.length})
                            </h3>
                            <div className="space-y-3">
                                {selectedOrder.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg border border-white/10">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg shadow-lg" />
                                        <div className="flex-1">
                                            <p className="text-white font-semibold">{item.name}</p>
                                            <p className="text-white/50 text-sm">Quantity: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white font-bold">${item.price}</p>
                                            <p className="text-white/50 text-xs">Total: ${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                                <span className="text-white font-bold text-lg">Total Amount:</span>
                                <span className="text-2xl font-bold text-green-400">${selectedOrder.total.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <button className="flex-1 btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg">
                                <FaEdit className="mr-2" /> Update Status
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-none shadow-lg">
                                <FaPrint className="mr-2" /> Print Invoice
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white border-none shadow-lg">
                                <FaTimesCircle className="mr-2" /> Cancel Order
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;