import React, { useState, useEffect, useContext, use } from 'react';
import { 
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
    FaHourglassHalf,
    FaStar,
    FaWarehouse,
    FaExclamationTriangle,
    FaPlus,
    FaShoppingCart,
    FaUsers
} from 'react-icons/fa';
import AuthContext from '../Context/AuthContext';

const SellerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [activeProducts, setActiveProducts] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);
    const [pendingOrders, setPendingOrders] = useState(0);
    const [loading, setLoading] = useState(true);
    console.log(user);
    // Simulate fetching dashboard data
    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, []);
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`http://localhost:3000/store/total_orders/${user.seller_id}`)
                const data = await response.json();
                setTotalOrders(data.totalOrders);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        if (user?.seller_id) {
            fetchStats();
        }
    }, [user?.seller_id]);
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`http://localhost:3000/store/active_products/${user.seller_id}`)
                const data = await response.json();
                setActiveProducts(data.activeProducts);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        if (user?.seller_id) {
            fetchStats();
        }
    }, [user?.seller_id]);
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`http://localhost:3000/store/orders/pending/${user.seller_id}`)
                const data = await response.json();
                setPendingOrders(data.pendingOrders);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        if (user?.seller_id) {
            fetchStats();
        }
    }, [user?.seller_id]);
    const statCards = [
        {
            title: 'Total Orders',
            value: totalOrders?.toLocaleString(),
            icon: <FaShoppingBag />,
            change: '+8.3%',
            isPositive: true,
            gradient: 'from-blue-500 to-blue-700',
            bgGradient: 'from-blue-500/20 to-blue-700/20'
        },
        {
            title: 'Active Products',
            value: activeProducts?.toLocaleString(),
            icon: <FaBoxOpen />,
            change: '+5.2%',
            isPositive: true,
            gradient: 'from-purple-500 to-purple-700',
            bgGradient: 'from-purple-500/20 to-purple-700/20'
        },
        {
            title: 'Pending Orders',
            value: pendingOrders?.toLocaleString(),
            icon: <FaClock />,
            change: '-3.1%',
            isPositive: false,
            gradient: 'from-orange-500 to-orange-700',
            bgGradient: 'from-orange-500/20 to-orange-700/20'
        }
    ];
    const [recentOrders, setRecentOrders] = useState([]);
    useEffect(() => {
        const fetchTotalProducts = async () => {
            try {
                const response = await fetch(`http://localhost:3000/store/orders/${user.seller_id}`);
                const data = await response.json();
                setRecentOrders(data);
            } catch (error) {
                console.error('Error fetching recent orders:', error);
            }
        };
        if (user?.seller_id) {
            fetchTotalProducts();
        }
    }, [user?.seller_id]);
    console.log(recentOrders);

    // const recentOrders = [
    //     { id: '#ORD-156', customer: 'Alice Johnson', product: 'Wireless Headphones', amount: '$89.99', status: 'pending', time: '5 mins ago' },
    //     { id: '#ORD-155', customer: 'Bob Williams', product: 'Smart Watch', amount: '$199.99', status: 'processing', time: '20 mins ago' },
    //     { id: '#ORD-154', customer: 'Carol Smith', product: 'USB-C Cable', amount: '$15.99', status: 'shipped', time: '1 hour ago' },
    //     { id: '#ORD-153', customer: 'David Brown', product: 'Phone Case', amount: '$25.50', status: 'completed', time: '2 hours ago' },
    //     { id: '#ORD-152', customer: 'Emma Davis', product: 'Screen Protector', amount: '$12.99', status: 'completed', time: '3 hours ago' }
    // ];



    // const topProducts = [
    //     { name: 'Wireless Headphones Pro', sales: 89, revenue: '$7,991', stock: 23, rating: 4.8 },
    //     { name: 'Smart Watch Elite', sales: 67, revenue: '$13,399', stock: 15, rating: 4.9 },
    //     { name: 'USB-C Hub 7-in-1', sales: 54, revenue: '$2,160', stock: 45, rating: 4.6 },
    //     { name: 'Bluetooth Speaker', sales: 48, revenue: '$3,840', stock: 8, rating: 4.7 },
    //     { name: 'Laptop Stand Aluminum', sales: 42, revenue: '$2,100', stock: 32, rating: 4.5 }
    // ];

    // const inventoryAlerts = [
    //     { product: 'Smart Watch Elite', stock: 15, threshold: 20, severity: 'warning' },
    //     { product: 'Bluetooth Speaker', stock: 8, threshold: 20, severity: 'critical' },
    //     { product: 'Phone Case Ultra', stock: 3, threshold: 20, severity: 'critical' }
    // ];

    const getStatusIcon = (status) => {
        switch(status) {
            case 'delivered': return <FaCheckCircle className="text-green-400" />;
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
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500"></div>
            </div>
        );
    }
    function timeAgo(dateString) {
        let past;

        // If already a Date object
        if (dateString instanceof Date) {
            past = dateString;
        } 
        // If string, try parsing
        else {
            past = new Date(Date.parse(dateString));
        }

        // Validation
        if (isNaN(past.getTime())) {
            return "Invalid date";
        }
        const now = new Date();
        console.log(now, past);
        const seconds = Math.floor((now - past) / 1000);

        if (seconds < 5) return "just now";

        const intervals = {
            year: 31536000,
            month: 2592000,
            day: 86400,
            hour: 3600,
            min: 60,
        };

        for (const unit in intervals) {
            const value = Math.floor(seconds / intervals[unit]);
            if (value >= 1) {
                return `${value} ${unit}${value > 1 ? "s" : ""} ago`;
            }
        }

        return `${seconds} sec ago`;
    }
    return (
        <div className="space-y-6">
            {/* Welcome Header */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            Welcome back, {user?.username || 'Seller'}!
                        </h1>
                        <p className="text-white/70">Here's your store performance overview.</p>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((stat, index) => (
                    <div 
                        key={index}
                        className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                        {/* Background gradient on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                        
                        <div className="flex items-center gap-5">
                            {/* Icon and Change */}
                            <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                {stat.icon}
                            </div>
                            
                            <div>{/* Value and Title */}
                                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                                <p className="text-white/60 text-sm">{stat.title}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders - Takes 2 columns */}
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FaShoppingBag className="text-emerald-400" />
                            Recent Orders
                        </h2>
                        {/* <button className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-300">
                            View All <FaArrowUp className="rotate-45" />
                        </button> */}
                    </div>
                    
                    <div className="space-y-3">
                        {recentOrders.slice(0, 5).map((order, index) => (
                            <div 
                                key={index}
                                className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer group"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="text-2xl">
                                        {getStatusIcon(order.order_status)}
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold group-hover:text-emerald-300 transition-colors duration-300">{order.title}</p>
                                        <p className="text-white/60 text-sm">{order.full_name}</p>
                                        <p className="text-white/40 text-xs">৳{order.total_price}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-white font-bold">{order.amount}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(order.status)}`}>
                                        {order.order_status}
                                    </span>
                                </div>
                                <div className="hidden md:block text-white/50 text-xs ml-4">
                                    {timeAgo(order.ordered_date)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Inventory Alerts - Takes 1 column
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <FaWarehouse className="text-orange-400" />
                            Inventory Alerts
                        </h2>
                    </div>
                    
                    <div className="space-y-4">
                        {inventoryAlerts.map((alert, index) => (
                            <div 
                                key={index}
                                className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                            >
                                <div className="flex items-start gap-3">
                                    <FaExclamationTriangle className={`text-xl mt-1 ${alert.severity === 'critical' ? 'text-red-400' : 'text-yellow-400'}`} />
                                    <div className="flex-1">
                                        <p className="text-white text-sm font-semibold mb-1">
                                            {alert.product}
                                        </p>
                                        <p className="text-white/60 text-xs mb-2">
                                            Only {alert.stock} items left in stock
                                        </p>
                                        <div className="w-full bg-white/10 rounded-full h-2">
                                            <div 
                                                className={`h-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`}
                                                style={{ width: `${(alert.stock / alert.threshold) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105">
                            Restock Products
                        </button>
                    </div>
                </div> */}
            </div>

            {/* Top Performing Products
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <FaChartLine className="text-purple-400" />
                        Top Performing Products
                    </h2>
                    <button className="text-purple-400 hover:text-purple-300 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-300">
                        View All <FaArrowUp className="rotate-45" />
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {topProducts.map((product, index) => (
                        <div 
                            key={index}
                            className="group p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                                    'bg-white/10'
                                }`}>
                                    {index + 1}
                                </div>
                                <div className="flex items-center gap-1">
                                    <FaStar className="text-yellow-400 text-xs" />
                                    <span className="text-white text-xs font-semibold">{product.rating}</span>
                                </div>
                            </div>
                            <p className="text-white text-sm font-semibold mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                                {product.name}
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-white/50 text-xs">Sales</span>
                                    <span className="text-white text-xs font-bold">{product.sales}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-white/50 text-xs">Revenue</span>
                                    <span className="text-emerald-400 text-xs font-bold">{product.revenue}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-white/50 text-xs">Stock</span>
                                    <span className={`text-xs font-bold ${product.stock < 20 ? 'text-orange-400' : 'text-white'}`}>
                                        {product.stock}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div> */}

            {/* Quick Actions */}
            {/* <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Add Product', icon: <FaPlus />, gradient: 'from-emerald-500 to-emerald-700' },
                        { label: 'View Orders', icon: <FaShoppingCart />, gradient: 'from-blue-500 to-blue-700' },
                        { label: 'Manage Store', icon: <FaStore />, gradient: 'from-orange-500 to-orange-700' }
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

export default SellerDashboard;