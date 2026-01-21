import React, { useState, useEffect } from 'react';
import { 
    FaChartLine,
    FaChartBar,
    FaChartPie,
    FaDollarSign,
    FaShoppingBag,
    FaUsers,
    FaEye,
    FaArrowUp,
    FaArrowDown,
    FaCalendarAlt,
    FaBoxOpen,
    FaStar,
    FaTrophy,
    FaPercentage,
    FaClock,
    FaMapMarkerAlt,
    FaFilter,
    FaDownload
} from 'react-icons/fa';

const SellerAnalytics = () => {
    const [loading, setLoading] = useState(true);
    const [timeRange, setTimeRange] = useState('week');
    const [chartType, setChartType] = useState('revenue');

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, []);

    // Analytics Data
    const overviewStats = [
        { 
            label: 'Total Revenue', 
            value: '$15,420.50', 
            change: '+12.5%', 
            isPositive: true, 
            icon: <FaDollarSign />, 
            gradient: 'from-emerald-500 to-emerald-700',
            description: 'vs last period'
        },
        { 
            label: 'Total Orders', 
            value: '128', 
            change: '+8.3%', 
            isPositive: true, 
            icon: <FaShoppingBag />, 
            gradient: 'from-blue-500 to-blue-700',
            description: 'vs last period'
        },
        { 
            label: 'Store Views', 
            value: '8,456', 
            change: '+15.7%', 
            isPositive: true, 
            icon: <FaEye />, 
            gradient: 'from-purple-500 to-purple-700',
            description: 'vs last period'
        },
        { 
            label: 'Conversion Rate', 
            value: '3.2%', 
            change: '-0.5%', 
            isPositive: false, 
            icon: <FaPercentage />, 
            gradient: 'from-orange-500 to-orange-700',
            description: 'vs last period'
        }
    ];

    const salesByDay = [
        { day: 'Mon', sales: 2400, orders: 24 },
        { day: 'Tue', sales: 1398, orders: 18 },
        { day: 'Wed', sales: 3800, orders: 32 },
        { day: 'Thu', sales: 3908, orders: 35 },
        { day: 'Fri', sales: 4800, orders: 42 },
        { day: 'Sat', sales: 3200, orders: 28 },
        { day: 'Sun', sales: 2890, orders: 25 }
    ];

    const topSellingProducts = [
        { 
            name: 'Wireless Headphones Pro', 
            sales: 89, 
            revenue: 7991, 
            views: 1234, 
            conversion: 7.2,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'
        },
        { 
            name: 'Smart Watch Elite Series', 
            sales: 67, 
            revenue: 13399, 
            views: 2156, 
            conversion: 3.1,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'
        },
        { 
            name: 'USB-C Hub 7-in-1', 
            sales: 54, 
            revenue: 2160, 
            views: 876, 
            conversion: 6.2,
            rating: 4.6,
            image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=200'
        },
        { 
            name: 'Bluetooth Speaker Portable', 
            sales: 48, 
            revenue: 3840, 
            views: 1543, 
            conversion: 3.1,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200'
        },
        { 
            name: 'Laptop Stand Aluminum', 
            sales: 42, 
            revenue: 2100, 
            views: 987, 
            conversion: 4.3,
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200'
        }
    ];

    const categoryPerformance = [
        { category: 'Electronics', revenue: 8940, percentage: 58, orders: 67, color: 'from-blue-500 to-blue-700' },
        { category: 'Fashion', revenue: 3210, percentage: 21, orders: 34, color: 'from-pink-500 to-pink-700' },
        { category: 'Home & Kitchen', revenue: 2180, percentage: 14, orders: 19, color: 'from-green-500 to-green-700' },
        { category: 'Sports', revenue: 1090, percentage: 7, orders: 8, color: 'from-orange-500 to-orange-700' }
    ];

    const customerInsights = {
        newCustomers: 42,
        returningCustomers: 86,
        averageOrderValue: 120.47,
        repeatPurchaseRate: 67
    };

    const trafficSources = [
        { source: 'Direct', visitors: 3456, percentage: 41, color: 'bg-emerald-500' },
        { source: 'Search', visitors: 2345, percentage: 28, color: 'bg-blue-500' },
        { source: 'Social Media', visitors: 1678, percentage: 20, color: 'bg-purple-500' },
        { source: 'Referral', visitors: 977, percentage: 11, color: 'bg-orange-500' }
    ];

    const recentActivity = [
        { time: '2 mins ago', event: 'New order received', detail: 'ORD-158 - $89.99', icon: <FaShoppingBag />, color: 'text-emerald-400' },
        { time: '15 mins ago', event: 'Product viewed', detail: 'Smart Watch Elite - 23 views', icon: <FaEye />, color: 'text-blue-400' },
        { time: '1 hour ago', event: 'Review received', detail: '5 stars on Wireless Headphones', icon: <FaStar />, color: 'text-yellow-400' },
        { time: '2 hours ago', event: 'Order completed', detail: 'ORD-157 delivered', icon: <FaBoxOpen />, color: 'text-green-400' },
        { time: '3 hours ago', event: 'Store view milestone', detail: 'Reached 8,000 total views', icon: <FaTrophy />, color: 'text-purple-400' }
    ];

    const maxSales = Math.max(...salesByDay.map(d => d.sales));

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
                        <FaChartLine className="text-emerald-400" />
                        Sales Analytics
                    </h1>
                    <p className="text-white/70">Track your store performance and insights</p>
                </div>
                <div className="flex gap-2">
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="today" className="bg-gray-800">Today</option>
                        <option value="week" className="bg-gray-800">This Week</option>
                        <option value="month" className="bg-gray-800">This Month</option>
                        <option value="year" className="bg-gray-800">This Year</option>
                    </select>
                    <button className="btn bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white border-none shadow-lg">
                        <FaDownload className="mr-2" />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {overviewStats.map((stat, index) => (
                    <div 
                        key={index}
                        className="group relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}>
                                    {stat.icon}
                                </div>
                                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${stat.isPositive ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                                    {stat.isPositive ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                                    <span className="text-xs font-bold">{stat.change}</span>
                                </div>
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-white/60 text-sm">{stat.label}</p>
                            <p className="text-white/40 text-xs mt-1">{stat.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Sales Chart */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <FaChartBar className="text-emerald-400" />
                        Sales Overview
                    </h2>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setChartType('revenue')}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${chartType === 'revenue' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                        >
                            Revenue
                        </button>
                        <button 
                            onClick={() => setChartType('orders')}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${chartType === 'orders' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                        >
                            Orders
                        </button>
                    </div>
                </div>

                {/* Simple Bar Chart */}
                <div className="space-y-4">
                    {salesByDay.map((day, index) => (
                        <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-white font-semibold w-12">{day.day}</span>
                                <span className="text-white/70">
                                    {chartType === 'revenue' ? `$${day.sales.toLocaleString()}` : `${day.orders} orders`}
                                </span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-full transition-all duration-500 shadow-lg"
                                    style={{ 
                                        width: chartType === 'revenue' 
                                            ? `${(day.sales / maxSales) * 100}%` 
                                            : `${(day.orders / 42) * 100}%` 
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Selling Products */}
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <FaTrophy className="text-yellow-400" />
                        Top Selling Products
                    </h2>
                    <div className="space-y-4">
                        {topSellingProducts.map((product, index) => (
                            <div 
                                key={index}
                                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                            >
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg ${
                                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                                    'bg-white/10'
                                }`}>
                                    {index + 1}
                                </div>
                                <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-semibold truncate">{product.name}</p>
                                    <div className="flex items-center gap-3 text-xs text-white/60 mt-1">
                                        <span className="flex items-center gap-1">
                                            <FaStar className="text-yellow-400" size={10} />
                                            {product.rating}
                                        </span>
                                        <span>{product.views} views</span>
                                        <span>{product.conversion}% conversion</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-emerald-400 font-bold">${product.revenue.toLocaleString()}</p>
                                    <p className="text-white/60 text-xs">{product.sales} sold</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Performance */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <FaChartPie className="text-purple-400" />
                        By Category
                    </h2>
                    <div className="space-y-4">
                        {categoryPerformance.map((cat, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-white font-semibold text-sm">{cat.category}</span>
                                    <span className="text-white/70 text-sm">{cat.percentage}%</span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                    <div 
                                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-500`}
                                        style={{ width: `${cat.percentage}%` }}
                                    ></div>
                                </div>
                                <div className="flex items-center justify-between text-xs text-white/60">
                                    <span>${cat.revenue.toLocaleString()}</span>
                                    <span>{cat.orders} orders</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Traffic Sources */}
                    <div className="mt-8 pt-6 border-t border-white/10">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <FaMapMarkerAlt className="text-blue-400" />
                            Traffic Sources
                        </h3>
                        <div className="space-y-3">
                            {trafficSources.map((source, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 flex-1">
                                        <div className={`w-2 h-2 rounded-full ${source.color}`}></div>
                                        <span className="text-white text-sm">{source.source}</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-white font-semibold text-sm">{source.visitors.toLocaleString()}</p>
                                        <p className="text-white/60 text-xs">{source.percentage}%</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Customer Insights & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Customer Insights */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <FaUsers className="text-blue-400" />
                        Customer Insights
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-2">New Customers</p>
                            <p className="text-white text-3xl font-bold">{customerInsights.newCustomers}</p>
                            <p className="text-green-400 text-xs mt-2">+12% vs last period</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-2">Returning</p>
                            <p className="text-white text-3xl font-bold">{customerInsights.returningCustomers}</p>
                            <p className="text-green-400 text-xs mt-2">+8% vs last period</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-2">Avg Order Value</p>
                            <p className="text-white text-3xl font-bold">${customerInsights.averageOrderValue}</p>
                            <p className="text-green-400 text-xs mt-2">+5% vs last period</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-2">Repeat Rate</p>
                            <p className="text-white text-3xl font-bold">{customerInsights.repeatPurchaseRate}%</p>
                            <p className="text-green-400 text-xs mt-2">+3% vs last period</p>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <FaClock className="text-orange-400" />
                        Recent Activity
                    </h2>
                    <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                            <div 
                                key={index}
                                className="flex items-start gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300"
                            >
                                <div className={`text-2xl ${activity.color} mt-1`}>
                                    {activity.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-semibold text-sm">{activity.event}</p>
                                    <p className="text-white/60 text-xs truncate">{activity.detail}</p>
                                </div>
                                <span className="text-white/50 text-xs whitespace-nowrap">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <FaChartLine className="text-emerald-400" />
                    Performance Metrics
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Best Selling Day', value: 'Friday', sublabel: '42 orders', icon: <FaCalendarAlt />, gradient: 'from-blue-500 to-blue-700' },
                        { label: 'Peak Hour', value: '2-4 PM', sublabel: 'Most active', icon: <FaClock />, gradient: 'from-purple-500 to-purple-700' },
                        { label: 'Avg Response Time', value: '2.5 hrs', sublabel: 'To customers', icon: <FaClock />, gradient: 'from-green-500 to-green-700' },
                        { label: 'Customer Rating', value: '4.8 ⭐', sublabel: 'From 89 reviews', icon: <FaStar />, gradient: 'from-yellow-500 to-yellow-700' }
                    ].map((metric, index) => (
                        <div 
                            key={index}
                            className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300"
                        >
                            <div className={`w-10 h-10 bg-gradient-to-br ${metric.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3`}>
                                {metric.icon}
                            </div>
                            <p className="text-white/60 text-xs mb-1">{metric.label}</p>
                            <p className="text-white text-2xl font-bold mb-1">{metric.value}</p>
                            <p className="text-white/50 text-xs">{metric.sublabel}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SellerAnalytics;