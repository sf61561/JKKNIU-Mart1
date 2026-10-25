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
    FaUserCog,
    FaTimes,
    FaSync,
    FaExclamationTriangle,
    FaUnlock
} from 'react-icons/fa';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 10;

    // Modals state
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState(null);

    // Form states
    const [newUser, setNewUser] = useState({
        full_name: '',
        username: '',
        email: '',
        password: '',
        phone_number: '',
        address: '',
        role: 'customer',
        status: 'active'
    });

    const [editUser, setEditUser] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    // Fetch users from database
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await fetch('http://localhost:3000/admin/users');
            if (!res.ok) throw new Error('Failed to fetch users');
            const data = await res.json();
            setUsers(data);
            setFilteredUsers(data);
        } catch (err) {
            console.error('Error fetching users:', err);
            showToast('Failed to load users: ' + err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Filter and search logic
    useEffect(() => {
        let result = [...users];

        // Search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(user => 
                (user.full_name && user.full_name.toLowerCase().includes(term)) ||
                (user.email && user.email.toLowerCase().includes(term)) ||
                (user.username && user.username.toLowerCase().includes(term)) ||
                (user.phone_number && user.phone_number.toLowerCase().includes(term)) ||
                (user.address && user.address.toLowerCase().includes(term))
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
            
            if (sortBy === 'orders' || sortBy === 'id' || sortBy === 'spent_raw') {
                aVal = parseFloat(aVal) || 0;
                bVal = parseFloat(bVal) || 0;
            } else {
                aVal = (aVal || '').toString().toLowerCase();
                bVal = (bVal || '').toString().toLowerCase();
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

    // Create User
    const handleCreateUser = async (e) => {
        e.preventDefault();
        if (!newUser.username || !newUser.email || !newUser.password) {
            showToast('Username, email, and password are required', 'error');
            return;
        }

        try {
            setIsSubmitting(true);
            const res = await fetch('http://localhost:3000/admin/users/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            });
            const data = await res.json();
            if (res.ok) {
                showToast(`New ${newUser.role} created successfully!`, 'success');
                setShowAddModal(false);
                setNewUser({
                    full_name: '',
                    username: '',
                    email: '',
                    password: '',
                    phone_number: '',
                    address: '',
                    role: 'customer',
                    status: 'active'
                });
                await fetchUsers();
            } else {
                showToast(data.error || 'Failed to create user', 'error');
            }
        } catch (err) {
            console.error('Error creating user:', err);
            showToast(err.message, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Update User
    const handleUpdateUser = async (e) => {
        e.preventDefault();
        if (!editUser || !editUser.id || !editUser.role) return;

        try {
            setIsSubmitting(true);
            const res = await fetch(`http://localhost:3000/admin/users/${editUser.role}/${editUser.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editUser)
            });
            const data = await res.json();
            if (res.ok) {
                showToast('User updated successfully!', 'success');
                setShowEditModal(false);
                if (showModal && selectedUser?.id === editUser.id && selectedUser?.role === editUser.role) {
                    setSelectedUser(prev => ({ ...prev, ...editUser }));
                }
                await fetchUsers();
            } else {
                showToast(data.error || 'Failed to update user', 'error');
            }
        } catch (err) {
            console.error('Error updating user:', err);
            showToast(err.message, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Toggle Status (Ban / Activate)
    const handleToggleStatus = async (user, targetStatus) => {
        if (!user || !user.id || !user.role) return;
        const actionLabel = targetStatus === 'banned' ? 'ban' : targetStatus === 'active' ? 'activate' : 'set to inactive';
        const confirmAction = window.confirm(`Are you sure you want to ${actionLabel} @${user.username}?`);
        if (!confirmAction) return;

        try {
            const res = await fetch(`http://localhost:3000/admin/users/${user.role}/${user.id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: targetStatus })
            });
            const data = await res.json();
            if (res.ok) {
                showToast(data.message || `User status changed to ${targetStatus}`, 'success');
                if (showModal && selectedUser?.id === user.id && selectedUser?.role === user.role) {
                    setSelectedUser(prev => ({ ...prev, status: targetStatus }));
                }
                await fetchUsers();
            } else {
                showToast(data.error || 'Failed to update user status', 'error');
            }
        } catch (err) {
            console.error('Error toggling user status:', err);
            showToast(err.message, 'error');
        }
    };

    // Delete User
    const handleDeleteUser = async (user) => {
        if (!user || !user.id || !user.role) return;
        const confirmDelete = window.confirm(`Are you sure you want to delete user "${user.full_name || user.username}"?`);
        if (!confirmDelete) return;

        try {
            const res = await fetch(`http://localhost:3000/admin/users/${user.role}/${user.id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (res.ok) {
                showToast(data.message || 'User deleted successfully', 'success');
                if (showModal && selectedUser?.id === user.id && selectedUser?.role === user.role) {
                    setShowModal(false);
                }
                await fetchUsers();
            } else {
                showToast(data.error || 'Failed to delete user', 'error');
            }
        } catch (err) {
            console.error('Delete error:', err);
            showToast(err.message, 'error');
        }
    };

    // Open Edit Modal
    const handleOpenEdit = (user) => {
        setEditUser({
            id: user.id,
            role: user.role,
            full_name: user.full_name || '',
            username: user.username || '',
            email: user.email || '',
            phone_number: user.phone_number !== 'N/A' ? user.phone_number : '',
            address: user.address !== 'N/A' ? user.address : '',
            status: user.status || 'active',
            password: ''
        });
        setShowEditModal(true);
    };

    // Export Users to CSV
    const handleExportCSV = () => {
        if (!filteredUsers.length) {
            showToast('No users to export', 'error');
            return;
        }

        const headers = ['ID', 'Role', 'Full Name', 'Username', 'Email', 'Phone', 'Address', 'Status', 'Joined Date', 'Orders', 'Spent'];
        const csvRows = [
            headers.join(','),
            ...filteredUsers.map(u => [
                u.id,
                `"${u.role}"`,
                `"${(u.full_name || '').replace(/"/g, '""')}"`,
                `"${(u.username || '').replace(/"/g, '""')}"`,
                `"${(u.email || '').replace(/"/g, '""')}"`,
                `"${(u.phone_number || '').replace(/"/g, '""')}"`,
                `"${(u.address || '').replace(/"/g, '""')}"`,
                `"${u.status}"`,
                `"${u.joinDate}"`,
                u.orders,
                `"${u.spent}"`
            ].join(','))
        ];

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `jkkniu_users_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Users exported to CSV!', 'success');
    };

    // Pagination
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage) || 1;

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
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
                <p className="text-white/70 animate-pulse text-lg">Connecting to database & loading users...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Toast Notification */}
            {toast && (
                <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md border text-white font-medium flex items-center gap-3 transition-all duration-300 ${
                    toast.type === 'success' 
                        ? 'bg-green-600/90 border-green-400/50' 
                        : 'bg-red-600/90 border-red-400/50'
                }`}>
                    {toast.type === 'success' ? <FaCheckCircle className="text-xl" /> : <FaExclamationTriangle className="text-xl" />}
                    <span>{toast.message}</span>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaUsers className="text-blue-400" />
                        User Management
                    </h1>
                    <p className="text-white/70">Manage customers, sellers, and administrators connected directly to database</p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={fetchUsers} 
                        className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl px-4 py-2 transition-all flex items-center gap-2"
                        title="Sync with database"
                    >
                        <FaSync className="text-blue-400 hover:rotate-180 transition-transform duration-500" />
                        Sync
                    </button>
                    <button 
                        onClick={() => setShowAddModal(true)}
                        className="btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2"
                    >
                        <FaUserPlus />
                        Add New User
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search by name, email, username, phone, or address..."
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
                            <option value="customer" className="bg-gray-800">Customers</option>
                            <option value="seller" className="bg-gray-800">Sellers</option>
                            <option value="admin" className="bg-gray-800">Admins</option>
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
                <div className="flex items-center justify-between flex-wrap gap-4 mt-4 pt-4 border-t border-white/10">
                    <div className="flex gap-2">
                        <button 
                            onClick={handleExportCSV}
                            className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1.5 transition-all duration-300 flex items-center gap-1.5"
                        >
                            <FaDownload /> Export CSV
                        </button>
                        <button 
                            onClick={() => { setSearchTerm(''); setFilterRole('all'); setFilterStatus('all'); }}
                            className="btn btn-sm bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1.5 transition-all duration-300 flex items-center gap-1.5"
                        >
                            <FaFilter /> Reset Filters
                        </button>
                    </div>
                    <span className="text-white/60 text-sm">
                        Showing {filteredUsers.length} of {users.length} total registered accounts
                    </span>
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
                                        Orders / Volume {getSortIcon('orders')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center text-white/50">
                                        No users found matching current filters.
                                    </td>
                                </tr>
                            ) : (
                                currentUsers.map((user) => (
                                    <tr 
                                        key={user.key_id || `${user.role}_${user.id}`}
                                        className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="text-white/70 font-mono">#{user.id}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {user.profile_picture ? (
                                                    <img 
                                                        src={user.profile_picture.startsWith('http') ? user.profile_picture : `http://localhost:3000/uploads/${user.profile_picture}`} 
                                                        alt={user.full_name} 
                                                        onError={(e) => { e.target.style.display = 'none'; }}
                                                        className="w-10 h-10 rounded-full object-cover shadow-lg border border-white/20"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                                        {user.full_name ? user.full_name.charAt(0).toUpperCase() : user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                                                    </div>
                                                )}
                                                <div>
                                                    <p 
                                                        onClick={() => handleViewUser(user)}
                                                        className="text-white font-semibold group-hover:text-blue-300 transition-colors duration-300 cursor-pointer"
                                                    >
                                                        {user.full_name}
                                                    </p>
                                                    <p className="text-white/50 text-xs">@{user.username} • {user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadge(user.role)} capitalize`}>
                                                {getRoleIcon(user.role)}
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(user.status)} capitalize`}>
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
                                                <p className="text-white font-semibold">{user.orders} {user.role === 'seller' ? 'store orders' : 'orders'}</p>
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
                                                    onClick={() => handleOpenEdit(user)}
                                                    className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                    title="Edit User"
                                                >
                                                    <FaEdit />
                                                </button>
                                                {user.status === 'banned' ? (
                                                    <button 
                                                        onClick={() => handleToggleStatus(user, 'active')}
                                                        className="p-2 bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Unban User"
                                                    >
                                                        <FaUnlock />
                                                    </button>
                                                ) : (
                                                    <button 
                                                        onClick={() => handleToggleStatus(user, 'banned')}
                                                        className="p-2 bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Ban User"
                                                    >
                                                        <FaBan />
                                                    </button>
                                                )}
                                                <button 
                                                    onClick={() => handleDeleteUser(user)}
                                                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                    title="Delete User"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {filteredUsers.length > 0 && (
                    <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-t border-white/10 flex-wrap gap-4">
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
                )}
            </div>

            {/* User Detail Modal */}
            {showModal && selectedUser && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaUserCog className="text-blue-400" />
                                User Details (ID: #{selectedUser.id})
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300 p-2">
                                <FaTimes />
                            </button>
                        </div>

                        {/* User Info */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                {selectedUser.profile_picture ? (
                                    <img 
                                        src={selectedUser.profile_picture.startsWith('http') ? selectedUser.profile_picture : `http://localhost:3000/uploads/${selectedUser.profile_picture}`} 
                                        alt={selectedUser.full_name} 
                                        className="w-20 h-20 rounded-full object-cover shadow-lg border-2 border-white/20"
                                    />
                                ) : (
                                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                                        {selectedUser.full_name ? selectedUser.full_name.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                )}
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white">{selectedUser.full_name}</h3>
                                    <p className="text-white/70">@{selectedUser.username}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadge(selectedUser.role)} capitalize`}>
                                            {getRoleIcon(selectedUser.role)}
                                            {selectedUser.role}
                                        </span>
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(selectedUser.status)} capitalize`}>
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
                                    <p className="text-white font-medium break-all">{selectedUser.email}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-green-400 mb-2">
                                        <FaPhone />
                                        <span className="text-xs font-semibold text-white/70">Phone</span>
                                    </div>
                                    <p className="text-white font-medium">{selectedUser.phone_number}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10 md:col-span-2">
                                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                                        <FaMapMarkerAlt />
                                        <span className="text-xs font-semibold text-white/70">Address</span>
                                    </div>
                                    <p className="text-white font-medium">{selectedUser.address}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-orange-400 mb-2">
                                        <FaCalendarAlt />
                                        <span className="text-xs font-semibold text-white/70">Joined</span>
                                    </div>
                                    <p className="text-white font-medium">{selectedUser.joinDate}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-yellow-400 mb-2">
                                        <FaUsers />
                                        <span className="text-xs font-semibold text-white/70">Activity</span>
                                    </div>
                                    <p className="text-white font-medium">{selectedUser.orders} {selectedUser.role === 'seller' ? 'store orders' : 'orders'} • {selectedUser.spent}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                            <button 
                                onClick={() => { setShowModal(false); handleOpenEdit(selectedUser); }}
                                className="flex-1 btn bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg flex items-center justify-center gap-2"
                            >
                                <FaEdit /> Edit User
                            </button>
                            {selectedUser.status === 'banned' ? (
                                <button 
                                    onClick={() => handleToggleStatus(selectedUser, 'active')}
                                    className="flex-1 btn bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg flex items-center justify-center gap-2"
                                >
                                    <FaUnlock /> Unban User
                                </button>
                            ) : (
                                <button 
                                    onClick={() => handleToggleStatus(selectedUser, 'banned')}
                                    className="flex-1 btn bg-gradient-to-r from-yellow-500 to-yellow-700 hover:from-yellow-600 hover:to-yellow-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg flex items-center justify-center gap-2"
                                >
                                    <FaBan /> Ban User
                                </button>
                            )}
                            <button 
                                onClick={() => handleDeleteUser(selectedUser)}
                                className="btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold py-2.5 rounded-xl border-none shadow-lg px-4 flex items-center justify-center gap-2"
                                title="Delete user"
                            >
                                <FaTrash />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add New User Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowAddModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaUserPlus className="text-blue-400" />
                                Add New Account
                            </h2>
                            <button onClick={() => setShowAddModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300">
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleCreateUser} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Account Role *</label>
                                    <select
                                        value={newUser.role}
                                        onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="customer">Customer</option>
                                        <option value="seller">Seller</option>
                                        <option value="admin">Administrator</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Account Status</label>
                                    <select
                                        value={newUser.status}
                                        onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="banned">Banned</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    value={newUser.full_name}
                                    onChange={(e) => setNewUser({ ...newUser, full_name: e.target.value })}
                                    placeholder="e.g. John Doe"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Username *</label>
                                    <input 
                                        type="text" 
                                        required
                                        value={newUser.username}
                                        onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                                        placeholder="e.g. johndoe12"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Email Address *</label>
                                    <input 
                                        type="email" 
                                        required
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Password *</label>
                                    <input 
                                        type="password" 
                                        required
                                        value={newUser.password}
                                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Phone Number</label>
                                    <input 
                                        type="text" 
                                        value={newUser.phone_number}
                                        onChange={(e) => setNewUser({ ...newUser, phone_number: e.target.value })}
                                        placeholder="017xxxxxxxx"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Address</label>
                                <textarea 
                                    rows="2"
                                    value={newUser.address}
                                    onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
                                    placeholder="Enter physical/residential address..."
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button 
                                    type="button" 
                                    onClick={() => setShowAddModal(false)}
                                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg transition-all"
                                >
                                    {isSubmitting ? 'Saving...' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit User Modal */}
            {showEditModal && editUser && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={() => setShowEditModal(false)}>
                    <div className="bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaEdit className="text-green-400" />
                                Edit User (@{editUser.username})
                            </h2>
                            <button onClick={() => setShowEditModal(false)} className="text-white/70 hover:text-white text-2xl transition-colors duration-300">
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleUpdateUser} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Role (Read-Only)</label>
                                    <input 
                                        type="text" 
                                        disabled
                                        value={editUser.role.toUpperCase()}
                                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/50 cursor-not-allowed capitalize font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Status</label>
                                    <select
                                        value={editUser.status}
                                        onChange={(e) => setEditUser({ ...editUser, status: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-slate-800 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="banned">Banned</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    value={editUser.full_name}
                                    onChange={(e) => setEditUser({ ...editUser, full_name: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Username *</label>
                                    <input 
                                        type="text" 
                                        required
                                        value={editUser.username}
                                        onChange={(e) => setEditUser({ ...editUser, username: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Email Address *</label>
                                    <input 
                                        type="email" 
                                        required
                                        value={editUser.email}
                                        onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">New Password (leave empty to keep current)</label>
                                    <input 
                                        type="password" 
                                        value={editUser.password}
                                        onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 text-sm font-semibold mb-1">Phone Number</label>
                                    <input 
                                        type="text" 
                                        value={editUser.phone_number}
                                        onChange={(e) => setEditUser({ ...editUser, phone_number: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-semibold mb-1">Address</label>
                                <textarea 
                                    rows="2"
                                    value={editUser.address}
                                    onChange={(e) => setEditUser({ ...editUser, address: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                                <button 
                                    type="button" 
                                    onClick={() => setShowEditModal(false)}
                                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg transition-all"
                                >
                                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
