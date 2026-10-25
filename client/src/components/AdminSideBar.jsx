import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FaTachometerAlt, 
    FaUsers, 
    FaBoxOpen, 
    FaShoppingBag, 
    FaStore,
    FaChartLine,
    FaCog,
    FaTags,
    FaClipboardList,
    FaChevronLeft,
    FaChevronRight
} from 'react-icons/fa';

const AdminSideBar = ({ isCollapsed: controlledCollapsed, setIsCollapsed: setControlledCollapsed }) => {
    const [localCollapsed, setLocalCollapsed] = useState(false);
    const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : localCollapsed;
    const setIsCollapsed = setControlledCollapsed || setLocalCollapsed;

    const menuItems = [
        { 
            title: 'Dashboard', 
            path: '/admin/dashboard', 
            icon: <FaTachometerAlt />,
            gradient: 'from-blue-500 to-blue-700'
        },
        { 
            title: 'Users', 
            path: '/admin/users', 
            icon: <FaUsers />,
            gradient: 'from-green-500 to-green-700'
        },
        { 
            title: 'Products', 
            path: '/admin/products', 
            icon: <FaBoxOpen />,
            gradient: 'from-purple-500 to-purple-700'
        },
        { 
            title: 'Orders', 
            path: '/admin/orders', 
            icon: <FaShoppingBag />,
            gradient: 'from-orange-500 to-orange-700'
        },
        { 
            title: 'Stores', 
            path: '/admin/stores', 
            icon: <FaStore />,
            gradient: 'from-pink-500 to-pink-700'
        },
        { 
            title: 'Categories', 
            path: '/admin/categories', 
            icon: <FaTags />,
            gradient: 'from-indigo-500 to-indigo-700'
        },
        { 
            title: 'Seller Applications', 
            path: '/admin/seller-applications', 
            icon: <FaClipboardList />,
            gradient: 'from-cyan-500 to-cyan-700'
        }
    ];

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-64'} min-h-screen bg-white/5 backdrop-blur-lg border-r border-white/20 shadow-2xl transition-all duration-300 ease-in-out fixed left-0 top-20 z-40`}>
            {/* Toggle Button */}
            <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-6 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50"
            >
                {isCollapsed ? <FaChevronRight size={12} /> : <FaChevronLeft size={12} />}
            </button>

            {/* Sidebar Header */}
            <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
                        <FaTachometerAlt />
                    </div>
                    {!isCollapsed && (
                        <div>
                            <h2 className="text-white font-bold text-lg">Admin Panel</h2>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="p-4 space-y-2">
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
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white/80 text-xs font-medium">System Online</span>
                    </div>
                    <p className="text-white/50 text-xs">All systems operational</p>
                </div>
            )}
        </aside>
    );
};

export default AdminSideBar;
