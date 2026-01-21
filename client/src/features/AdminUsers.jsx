import React, { useState, useEffect } from 'react';
import { 
    FaUsers, 
    FaSearch, 
    FaUserPlus,
    FaFilter,
    FaEdit,
    FaTrash,
    FaBan,
    FaCheckCircle,
    FaEye,
    FaUserShield,
    FaUserTag,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaSortUp,
    FaSortDown,
    FaSort,
    FaDownload,
    FaUserCog
} from 'react-icons/fa';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 10;

    // Fetch users from API
    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            const mockUsers = [
                { id: 1, full_name: 'John Doe', username: 'johndoe', email: 'john@example.com', phone_number: '+1234567890', address: '123 Main St, NYC', role: 'customer', status: 'active', joinDate: '2024-01-15', orders: 23, spent: '$2,345' },
                { id: 2, full_name: 'Jane Smith', username: 'janesmith', email: 'jane@example.com', phone_number: '+1234567891', address: '456 Oak Ave, LA', role: 'seller', status: 'active', joinDate: '2024-02-20', orders: 45, spent: '$5,678' },
                { id: 3, full_name: 'Mike Johnson', username: 'mikej', email: 'mike@example.com', phone_number: '+1234567892', address: '789 Pine Rd, Chicago', role: 'customer', status: 'inactive', joinDate: '2024-03-10', orders: 12, spent: '$1,234' },
                { id: 4, full_name: 'Sarah Williams', username: 'sarahw', email: 'sarah@example.com', phone_number: '+1234567893', address: '321 Elm St, Boston', role: 'admin', status: 'active', joinDate: '2024-01-05', orders: 0, spent: '$0' },
                { id: 5, full_name: 'Tom Brown', username: 'tomb', email: 'tom@example.com', phone_number: '+1234567894', address: '654 Maple Dr, Miami', role: 'customer', status: 'active', joinDate: '2024-04-12', orders: 34, spent: '$3,890' },
                { id: 6, full_name: 'Emily Davis', username: 'emilyd', email: 'emily@example.com', phone_number: '+1234567895', address: '987 Birch Ln, Seattle', role: 'seller', status: 'active', joinDate: '2024-02-28', orders: 56, spent: '$6,789' },
                { id: 7, full_name: 'David Wilson', username: 'davidw', email: 'david@example.com', phone_number: '+1234567896', address: '147 Cedar Ave, Denver', role: 'customer', status: 'banned', joinDate: '2024-03-15', orders: 8, spent: '$890' },
                { id: 8, full_name: 'Lisa Anderson', username: 'lisaa', email: 'lisa@example.com', phone_number: '+1234567897', address: '258 Spruce St, Austin', role: 'customer', status: 'active', joinDate: '2024-04-20', orders: 19, spent: '$2,100' },
            ];
            setUsers(mockUsers);
            setFilteredUsers(mockUsers);
            setLoading(false);
        }, 1000);
    }, []);

    // Filter and search logic
    useEffect(() => {
        let result = users;

        // Search filter
        if (searchTerm) {
            result = result.filter(user => 
                user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.username.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Role filter
        if (filterRole !== 'all') {
            result = result.filter(user => user.role === filterRole);
        }

        // Status filter
        if (filterStatus !== 'all') {
            result = result.filter(user => user.status === filterStatus);
        }

        // Sort
        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'orders' || sortBy === 'id') {
                aVal = parseInt(aVal);
                bVal = parseInt(bVal);
            }
            
            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        setFilteredUsers(result);
        setCurrentPage(1);
    }, [searchTerm, filterRole, filterStatus, sortBy, sortOrder, users]);

    // Pagination
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    const getRoleBadge = (role) => {
        const roleStyles = {
            admin: 'bg-red-500/20 text-red-300 border-red-500/50',
            seller: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
            customer: 'bg-blue-500/20 text-blue-300 border-blue-500/50'
        };
        return roleStyles[role] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusBadge = (status) => {
        const statusStyles = {
            active: 'bg-green-500/20 text-green-300 border-green-500/50',
            inactive: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            banned: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getRoleIcon = (role) => {
        switch(role) {
            case 'admin': return <FaUserShield className="text-red-400" />;
            case 'seller': return <FaUserTag className="text-purple-400" />;
            case 'customer': return <FaUsers className="text-blue-400" />;
            default: return <FaUsers />;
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

    const handleViewUser = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    const stats = {
        total: users.length,
        active: users.filter(u => u.status === 'active').length,
        customers: users.filter(u => u.role === 'customer').length,
        sellers: users.filter(u => u.role === 'seller').length,
        admins: users.filter(u => u.role === 'admin').length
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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaUsers className="text-blue-400" />
                        User Management
                    </h1>
                    <p className="text-white/70">Manage and monitor all users in your platform</p>
                </div>
                <button className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    <FaUserPlus className="mr-2" />
                    Add New User
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                    { label: 'Total Users', value: stats.total, icon: <FaUsers />, gradient: 'from-blue-500 to-blue-700' },
                    { label: 'Active Users', value: stats.active, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Customers', value: stats.customers, icon: <FaUsers />, gradient: 'from-purple-500 to-purple-700' },
                    { label: 'Sellers', value: stats.sellers, icon: <FaUserTag />, gradient: 'from-orange-500 to-orange-700' },
                    { label: 'Admins', value: stats.admins, icon: <FaUserShield />, gradient: 'from-red-500 to-red-700' }
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center text-white text-xl mb-3 shadow-lg`}>
                            {stat.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                        <p className="text-white/60 text-sm">{stat.label}</p>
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
                                placeholder="Search by name, email, or username..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Role Filter */}
                    <div>
                        <select
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Roles</option>
                            <option value="customer" className="bg-gray-800">Customer</option>
                            <option value="seller" className="bg-gray-800">Seller</option>
                            <option value="admin" className="bg-gray-800">Admin</option>
                        </select>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Status</option>
                            <option value="active" className="bg-gray-800">Active</option>
                            <option value="inactive" className="bg-gray-800">Inactive</option>
                            <option value="banned" className="bg-gray-800">Banned</option>
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                    <button className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300">
                        <FaDownload className="mr-1" /> Export
                    </button>
                    <button className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all duration-300">
                        <FaFilter className="mr-1" /> More Filters
                    </button>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/10 border-b border-white/20">
                            <tr>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('id')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        ID {getSortIcon('id')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('full_name')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        User {getSortIcon('full_name')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('role')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        Role {getSortIcon('role')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('status')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        Status {getSortIcon('status')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('joinDate')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        Joined {getSortIcon('joinDate')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('orders')} className="flex items-center gap-2 text-white font-semibold hover:text-blue-300 transition-colors duration-300">
                                        Orders {getSortIcon('orders')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.map((user, index) => (
                                <tr 
                                    key={user.id}
                                    className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                                >
                                    <td className="px-6 py-4">
                                        <span className="text-white/70 font-mono">#{user.id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                                {user.full_name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold group-hover:text-blue-300 transition-colors duration-300">{user.full_name}</p>
                                                <p className="text-white/50 text-xs">{user.username}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadge(user.role)} capitalize`}>
                                            {getRoleIcon(user.role)}
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(user.status)} capitalize`}>
                                            {user.status === 'active' && <FaCheckCircle />}
                                            {user.status === 'banned' && <FaBan />}
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-white/70 text-sm">{user.joinDate}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-white font-semibold">{user.orders}</p>
                                            <p className="text-white/50 text-xs">{user.spent}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handleViewUser(user)}
                                                className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="View Details"
                                            >
                                                <FaEye />
                                            </button>
                                            <button 
                                                className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="Edit User"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button 
                                                className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="Delete User"
                                            >
                                                <FaTrash />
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
                        Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} users
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                        >
                            Previous
                        </button>
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                    currentPage === i + 1
                                        ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg'
                                        : 'bg-white/10 hover:bg-white/20 text-white'
                                }`}
                            >
                                {i + 1}
                            </button>
                        ))}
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

            {/* User Detail Modal */}
            {showModal && selectedUser && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl transform transition-all duration-300 scale-100" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaUserCog className="text-blue-400" />
                                User Details
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300">
                                ×
                            </button>
                        </div>

                        {/* User Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                                    {selectedUser.full_name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white">{selectedUser.full_name}</h3>
                                    <p className="text-white/70">@{selectedUser.username}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getRoleBadge(selectedUser.role)} capitalize`}>
                                            {getRoleIcon(selectedUser.role)}
                                            {selectedUser.role}
                                        </span>
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(selectedUser.status)} capitalize`}>
                                            {selectedUser.status}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                                        <FaEnvelope />
                                        <span className="text-xs font-semibold text-white/70">Email</span>
                                    </div>
                                    <p className="text-white">{selectedUser.email}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-green-400 mb-2">
                                        <FaPhone />
                                        <span className="text-xs font-semibold text-white/70">Phone</span>
                                    </div>
                                    <p className="text-white">{selectedUser.phone_number}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 md:col-span-2">
                                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                                        <FaMapMarkerAlt />
                                        <span className="text-xs font-semibold text-white/70">Address</span>
                                    </div>
                                    <p className="text-white">{selectedUser.address}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-orange-400 mb-2">
                                        <FaCalendarAlt />
                                        <span className="text-xs font-semibold text-white/70">Joined</span>
                                    </div>
                                    <p className="text-white">{selectedUser.joinDate}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-yellow-400 mb-2">
                                        <FaUsers />
                                        <span className="text-xs font-semibold text-white/70">Activity</span>
                                    </div>
                                    <p className="text-white">{selectedUser.orders} orders • {selectedUser.spent}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6">
                            <button className="flex-1 btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg">
                                <FaEdit className="mr-2" /> Edit User
                            </button>
                            <button className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white border-none shadow-lg">
                                <FaBan className="mr-2" /> Ban User
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;