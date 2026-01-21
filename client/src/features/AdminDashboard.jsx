import React, { useState, useEffect, useContext } from 'react';
import { 
    FaUsers, 
    FaBoxOpen, 
    FaShoppingBag, 
    FaDollarSign,
    FaArrowUp,
    FaArrowDown,
    FaStore,
    FaChartLine,
    FaEye,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaTruck,
    FaHourglassHalf
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalProducts: 0,
        totalOrders: 0
    });
    const [loading, setLoading] = useState(true);

    // Simulate fetching dashboard data
    useEffect(() => {
        fetch('http://localhost:3000/stats', {
            method: 'GET',
            credentials: 'include'
        })
        .then(res => res.json())
        .then(data => {
        setTimeout(() => {
            setStats(data);
            setLoading(false);
        }, 1000);
    })
    }, []);

    const statCards = [
        {
            title: 'Total Users',
            value: stats.totalUsers.toLocaleString(),
            icon: <FaUsers />,
            change: '0%',
            isPositive: true,
            gradient: 'from-blue-500 to-blue-700',
            bgGradient: 'from-blue-500/20 to-blue-700/20'
        },
        {
            title: 'Total Stores',
            value: stats.totalStores.toLocaleString(),
            icon: <FaStore />,
            change: '0%',
            isPositive: true,
            gradient: 'from-orange-500 to-orange-700',
            bgGradient: 'from-orange-500/20 to-orange-700/20'
        },
        {
            title: 'Total Products',
            value: stats.totalProducts.toLocaleString(),
            icon: <FaBoxOpen />,
            change: '0%',
            isPositive: true,
            gradient: 'from-purple-500 to-purple-700',
            bgGradient: 'from-purple-500/20 to-purple-700/20'
        },
        {
            title: 'Total Orders',
            value: stats.totalOrders.toLocaleString(),
            icon: <FaShoppingBag />,
            gradient: 'from-green-500 to-green-700',
        }
    ];

    // const recentOrders = [
    //     { id: '#ORD-001', customer: 'John Doe', amount: '$125.00', status: 'completed', time: '2 mins ago' },
    //     { id: '#ORD-002', customer: 'Jane Smith', amount: '$89.50', status: 'processing', time: '15 mins ago' },
    //     { id: '#ORD-003', customer: 'Mike Johnson', amount: '$234.00', status: 'shipped', time: '1 hour ago' },
    //     { id: '#ORD-004', customer: 'Sarah Williams', amount: '$156.75', status: 'pending', time: '2 hours ago' },
    //     { id: '#ORD-005', customer: 'Tom Brown', amount: '$299.99', status: 'completed', time: '3 hours ago' }
    // ];

    const [recentOrders,setRecentOrders] = useState([]);
    useEffect(() => {
        setTimeout(() => {
        fetch('http://localhost:3000/admin/recent-orders')
        .then(res => res.json())
        .then(data => {
            setRecentOrders(data);
            setLoading(false);
        });}, 100);
    }, []);

    const topProducts = [
        { name: 'Wireless Headphones', sales: 234, revenue: '$11,700', trend: '+15%' },
        { name: 'Smart Watch Pro', sales: 189, revenue: '$9,450', trend: '+22%' },
        { name: 'Laptop Stand', sales: 156, revenue: '$4,680', trend: '+8%' },
        { name: 'USB-C Hub', sales: 145, revenue: '$3,625', trend: '+12%' },
        { name: 'Mechanical Keyboard', sales: 132, revenue: '$6,600', trend: '+18%' }
    ];

    const getStatusIcon = (status) => {
        switch(status) {
            case 'completed': return <FaCheckCircle className="text-green-400" />;
            case 'processing': return <FaHourglassHalf className="text-yellow-400" />;
            case 'shipped': return <FaTruck className="text-blue-400" />;
            case 'pending': return <FaClock className="text-orange-400" />;
            default: return <FaTimesCircle className="text-red-400" />;
        }
    };

    const getStatusBadge = (status) => {
        const statusStyles = {
            completed: 'bg-green-500/20 text-green-300 border-green-500/50',
            processing: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            shipped: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
            pending: 'bg-orange-500/20 text-orange-300 border-orange-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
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
            {/* Welcome Header */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            Welcome back, {user?.username || 'Admin'}! 👋
                        </h1>
                        <p className="text-white/70">Here's what's happening with your store today.</p>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <div 
                        key={index}
                        className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                        {/* Background gradient on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10">
                            {/* Icon and Change */}
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                    {stat.icon}
                                </div>
                                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${stat.isPositive ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                                    {stat.isPositive ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                                    <span className="text-xs font-bold">{stat.change}</span>
                                </div>
                            </div>
                            
                            {/* Value and Title */}
                            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-white/60 text-sm">{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                {/* Recent Orders - Takes 2 columns */}
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FaShoppingBag className="text-blue-400" />
                            Recent Orders
                        </h2>
                        <button className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-300">
                            View All <FaArrowUp className="rotate-45" />
                        </button>
                    </div>
                    
                    <div className="space-y-3">
                        {recentOrders.map((order, index) => (
                            <div 
                                key={index}
                                className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer group"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="text-2xl">
                                        {getStatusIcon(order.order_status)}
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold group-hover:text-blue-300 transition-colors duration-300">{order.id}</p>
                                        <p className="text-white/60 text-sm">{order.full_name}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-white font-bold">৳{order.total_price}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(order.order_status)}`}>
                                        {order.order_status}
                                    </span>
                                </div>
                                <div className="hidden md:block text-white/50 text-xs ml-4">
                                    {order.ordered_date.split('T')[0]+' '+order.ordered_date.split('T')[1].split('.')[0]}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Products - Takes 1 column */}
                {/* <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FaChartLine className="text-green-400" />
                            Top Products
                        </h2>
                    </div>
                    
                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div 
                                key={index}
                                className="group cursor-pointer"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-start gap-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                                            index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                            index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                                            index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                                            'bg-white/10'
                                        }`}>
                                            {index + 1}
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-semibold group-hover:text-blue-300 transition-colors duration-300">
                                                {product.name}
                                            </p>
                                            <p className="text-white/50 text-xs">{product.sales} sales</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-white font-bold text-sm">{product.revenue}</p>
                                        <p className="text-green-400 text-xs font-semibold">{product.trend}</p>
                                    </div>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-1.5">
                                    <div 
                                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-1.5 rounded-full transition-all duration-500"
                                        style={{ width: `${(product.sales / 234) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div> */}
            </div>

            {/* Quick Actions */}
            {/* <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Add Product', icon: <FaBoxOpen />, gradient: 'from-purple-500 to-purple-700' },
                        { label: 'Manage Orders', icon: <FaShoppingBag />, gradient: 'from-green-500 to-green-700' },
                        { label: 'View Reports', icon: <FaChartLine />, gradient: 'from-blue-500 to-blue-700' },
                        { label: 'Manage Stores', icon: <FaStore />, gradient: 'from-orange-500 to-orange-700' }
                    ].map((action, index) => (
                        <button 
                            key={index}
                            className={`flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br ${action.gradient} rounded-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 group`}
                        >
                            <div className="text-4xl text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                                {action.icon}
                            </div>
                            <span className="text-white font-semibold text-sm">{action.label}</span>
                        </button>
                    ))}
                </div>
            </div> */}
        </div>
    );
};

export default AdminDashboard;