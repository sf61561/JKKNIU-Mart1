import React, { useState, useEffect, useContext } from 'react';
import { FaBox, FaSearch, FaCheckCircle, FaTruck, FaClock, FaTimesCircle, FaHourglassHalf, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';
import { Link } from 'react-router-dom';

const TrackOrder = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.username) {
            fetch(`http://localhost:3000/${user.username}/orders`, {
                credentials: 'include'
            })
            .then(response => response.json())
            .then(data => {
                setOrders(data);
                setFilteredOrders(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching orders:', error);
                setLoading(false);
            });
        }
    }, [user]);

    useEffect(() => {
        const filtered = orders.filter(order =>
            order.order_id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.product_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.status?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredOrders(filtered);
    }, [searchTerm, orders]);

    const getStatusBadge = (status) => {
        switch (status?.toLowerCase()) {
            case 'delivered':
                return 'bg-green-500/20 text-green-300 border-green-500/50';
            case 'shipped':
                return 'bg-purple-500/20 text-purple-300 border-purple-500/50';
            case 'processing':
                return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
            case 'pending':
                return 'bg-orange-500/20 text-orange-300 border-orange-500/50';
            case 'cancelled':
                return 'bg-red-500/20 text-red-300 border-red-500/50';
            default:
                return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'delivered':
                return <FaCheckCircle />;
            case 'shipped':
                return <FaTruck />;
            case 'processing':
                return <FaHourglassHalf />;
            case 'pending':
                return <FaClock />;
            case 'cancelled':
                return <FaTimesCircle />;
            default:
                return <FaBox />;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6'>
                    <div className='flex items-center gap-3 mb-4'>
                        <div className='w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg'>
                            <FaBox className='text-white text-2xl' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-800'>Track Orders</h1>
                            <p className='text-gray-600 mt-1'>Monitor your order status and delivery</p>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className='relative mt-6'>
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by order ID, product name, or status..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        />
                    </div>
                </div>

                {/* Orders Table */}
                <div className='bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden'>
                    {filteredOrders.length === 0 ? (
                        <div className='text-center py-16'>
                            <div className='w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <FaBox className='text-gray-400 text-4xl' />
                            </div>
                            <h3 className='text-xl font-bold text-gray-800 mb-2'>No Orders Found</h3>
                            <p className='text-gray-600'>
                                {searchTerm ? 'Try adjusting your search terms' : 'You haven\'t placed any orders yet'}
                            </p>
                        </div>
                    ) : (
                        <div className='overflow-x-auto'>
                            <table className='w-full'>
                                <thead className='bg-gradient-to-r from-blue-500/80 to-blue-700/80 backdrop-blur-sm'>
                                    <tr>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Order ID
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Product
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Quantity
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Total Price
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Status
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Payment
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Address
                                        </th>
                                        <th className='px-6 py-4 text-left text-white font-bold uppercase tracking-wider text-sm'>
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-white/10'>
                                    {filteredOrders.map((order) => (
                                        <tr 
                                            key={order.order_id}
                                            className='hover:bg-white/10 transition-all duration-300 group backdrop-blur-sm'
                                        >
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className='text-blue-600 font-mono font-bold group-hover:text-blue-800 transition-colors duration-300'>
                                                    #{order.id}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4'>
                                                <div className='flex items-center gap-3'>
                                                    <img
                                                        src={order.image || 'https://via.placeholder.com/50'}
                                                        alt={order.title}
                                                        className='w-12 h-12 rounded-lg object-cover border-2 border-gray-200'
                                                    />
                                                    <span className='text-gray-800 font-semibold'>
                                                        {order.title || 'Product'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className='text-gray-700 font-semibold'>
                                                    {order.quantity}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className='text-blue-600 font-bold text-lg'>
                                                    ৳{order.total_price?.toFixed(2) || '0.00'}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(order.order_status)}`}>
                                                    {getStatusIcon(order.order_status)}
                                                    {order.order_status || 'pending'}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 whitespace-nowrap'>
                                                <span className='text-gray-700 text-sm capitalize'>
                                                    {order.payment_option === 'cashOnDelivery' ? 'Cash on Delivery' : 'Online Payment'}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4'>
                                                <div className='flex items-start gap-2 max-w-xs'>
                                                    <FaMapMarkerAlt className='text-gray-400 mt-1 flex-shrink-0' />
                                                    <div className='text-sm text-gray-600'>
                                                        <p className='font-semibold text-gray-800'>{order.full_name}</p>
                                                        <p>{order.street_address}</p>
                                                        <p>{order.city}, {order.state_or_division} {order.zip_code}</p>
                                                        <p>{order.country}</p>
                                                        <p className='text-gray-500 mt-1'>{order.phone}</p>
                                            <td className='px-6 py-4'>
                                                {order.order_status?.toLowerCase() === 'delivered' && (
                                                    <Link to={`/product/${order.product_id}/reviews`}><button
                                                        className='bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105 shadow-md hover:shadow-lg flex items-center gap-2'
                                                    >
                                                        <FaStar />
                                                        Leave Review
                                                    </button></Link>
                                                )}
                                            </td>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Summary Stats */}
                {filteredOrders.length > 0 && (
                    <div className='mt-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-6'>
                        <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                            <div className='bg-white/10 backdrop-blur-sm border-2 border-blue-300/30 rounded-xl p-4'>
                                <p className='text-sm text-blue-600 font-semibold mb-1'>Total Orders</p>
                                <p className='text-2xl font-bold text-blue-800'>{filteredOrders.length}</p>
                            </div>
                            <div className='bg-white/10 backdrop-blur-sm border-2 border-green-300/30 rounded-xl p-4'>
                                <p className='text-sm text-green-600 font-semibold mb-1'>Delivered</p>
                                <p className='text-2xl font-bold text-green-800'>
                                    {filteredOrders.filter(o => o.status === 'delivered').length}
                                </p>
                            </div>
                            <div className='bg-white/10 backdrop-blur-sm border-2 border-purple-300/30 rounded-xl p-4'>
                                <p className='text-sm text-purple-600 font-semibold mb-1'>In Transit</p>
                                <p className='text-2xl font-bold text-purple-800'>
                                    {filteredOrders.filter(o => o.status === 'shipped').length}
                                </p>
                            </div>
                            <div className='bg-white/10 backdrop-blur-sm border-2 border-orange-300/30 rounded-xl p-4'>
                                <p className='text-sm text-orange-600 font-semibold mb-1'>Total Spent</p>
                                <p className='text-2xl font-bold text-orange-800'>
                                    ৳{filteredOrders.reduce((sum, o) => sum + (o.total_price || 0), 0).toFixed(2)}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;