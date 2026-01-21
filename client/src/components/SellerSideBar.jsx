import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FaTachometerAlt, 
    FaBoxOpen, 
    FaShoppingBag, 
    FaStore,
    FaChartLine,
    FaTags,
    FaWallet,
    FaStar,
    FaCog,
    FaChevronLeft,
    FaChevronRight,
    FaPlus,
    FaClipboardList
} from 'react-icons/fa';

const SellerSideBar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const menuItems = [
        { 
            title: 'Dashboard', 
            path: '/seller/dashboard', 
            icon: <FaTachometerAlt />,
            gradient: 'from-emerald-500 to-emerald-700'
        },
        { 
            title: 'My Store', 
            path: '/seller/store', 
            icon: <FaStore />,
            gradient: 'from-blue-500 to-blue-700'
        },
        { 
            title: 'Products', 
            path: '/seller/products', 
            icon: <FaBoxOpen />,
            gradient: 'from-purple-500 to-purple-700'
        },
        { 
            title: 'Add Product', 
            path: '/seller/add-product', 
            icon: <FaPlus />,
            gradient: 'from-pink-500 to-pink-700'
        },
        { 
            title: 'Orders', 
            path: '/seller/orders', 
            icon: <FaShoppingBag />,
            gradient: 'from-orange-500 to-orange-700'
        },
        { 
            title: 'Reviews', 
            path: '/seller/reviews', 
            icon: <FaStar />,
            gradient: 'from-yellow-500 to-yellow-700'
        },
        { 
            title: 'Inventory', 
            path: '/seller/inventory', 
            icon: <FaClipboardList />,
            gradient: 'from-indigo-500 to-indigo-700'
        }
    ];

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-64'} min-h-screen bg-white/5 backdrop-blur-lg border-r border-white/20 shadow-2xl transition-all duration-300 ease-in-out fixed left-0 top-20 z-40`}>
            {/* Toggle Button */}
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-6 w-6 h-6 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50"
            >
                {isCollapsed ? <FaChevronRight size={12} /> : <FaChevronLeft size={12} />}
            </button>

            {/* Sidebar Header */}
            <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
                        <FaStore />
                    </div>
                    {!isCollapsed && (
                        <div>
                            <h2 className="text-white font-bold text-lg">Seller Panel</h2>
                            <p className="text-white/60 text-xs">Manage Your Store</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-300px)]">
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) =>
                            `group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 relative overflow-hidden ${
                                isActive 
                                    ? 'bg-gradient-to-r ' + item.gradient + ' text-white shadow-lg scale-105' 
                                    : 'text-white/70 hover:text-white hover:bg-white/10'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {/* Animated background on hover */}
                                {!isActive && (
                                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                                )}
                                
                                {/* Icon */}
                                <div className={`relative z-10 text-xl ${isActive ? 'transform scale-110' : 'group-hover:scale-110'} transition-transform duration-300`}>
                                    {item.icon}
                                </div>
                                
                                {/* Text */}
                                {!isCollapsed && (
                                    <span className="relative z-10 font-semibold text-sm whitespace-nowrap">
                                        {item.title}
                                    </span>
                                )}

                                {/* Active indicator */}
                                {isActive && (
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-l-full"></div>
                                )}

                                {/* Tooltip for collapsed state */}
                                {isCollapsed && (
                                    <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 whitespace-nowrap shadow-xl z-50">
                                        {item.title}
                                        <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                                    </div>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer section */}
            {!isCollapsed && (
                <div className="absolute bottom-6 left-4 right-4 p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span className="text-white/80 text-xs font-medium">Store Active</span>
                    </div>
                    <p className="text-white/50 text-xs">Your store is live</p>
                </div>
            )}
        </aside>
    );
};

export default SellerSideBar;