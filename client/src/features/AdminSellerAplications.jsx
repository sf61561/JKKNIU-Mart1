import React, { useState, useEffect } from 'react';
import { 
    FaClipboardList, 
    FaSearch, 
    FaEye,
    FaCheckCircle,
    FaTimesCircle,
    FaClock,
    FaUser,
    FaStore,
    FaFileAlt,
    FaIdCard,
    FaUniversity,
    FaTruck,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaBox,
    FaMoneyBillWave,
    FaShieldAlt,
    FaCalendarAlt,
    FaFilter,
    FaDownload,
    FaSortUp,
    FaSortDown,
    FaSort,
    FaImage,
    FaExclamationTriangle,
    FaInfoCircle
} from 'react-icons/fa';

const AdminSellerApplications = () => {
    const [applications, setApplications] = useState([]);
    const [filteredApplications, setFilteredApplications] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('id');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(true);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [apply,setApply]=useState([]);
    const applicationsPerPage = 10;
    const upload_file_path="localhost:3000/";
    // Fetch applications
    useEffect(() => {
        setTimeout(() => {
            fetch("http://localhost:3000/applications", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            .then(response => response.json())
            .then(data => {
                setApplications(data);
                setFilteredApplications(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching applications:", error);
                setLoading(false);
            });
        }, 1000);
    }, []);

    // Filter and search
    useEffect(() => {
        let result = applications;

        if (searchTerm) {
            result = result.filter(app => 
                app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.storeName.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterStatus !== 'all') {
            result = result.filter(app => app.status === filterStatus);
        }

        result.sort((a, b) => {
            let aVal = a[sortBy];
            let bVal = b[sortBy];
            
            if (sortBy === 'submittedDate') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
            }
            
            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        setFilteredApplications(result);
        setCurrentPage(1);
    }, [searchTerm, filterStatus, sortBy, sortOrder, applications]);

    // Pagination
    const indexOfLastApplication = currentPage * applicationsPerPage;
    const indexOfFirstApplication = indexOfLastApplication - applicationsPerPage;
    const currentApplications = filteredApplications.slice(indexOfFirstApplication, indexOfLastApplication);
    const totalPages = Math.ceil(filteredApplications.length / applicationsPerPage);

    const getStatusBadge = (status) => {
        const statusStyles = {
            pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
            approved: 'bg-green-500/20 text-green-300 border-green-500/50',
            rejected: 'bg-red-500/20 text-red-300 border-red-500/50'
        };
        return statusStyles[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    };

    const getStatusIcon = (status) => {
        switch(status) {
            case 'pending': return <FaClock className="text-yellow-400" />;
            case 'approved': return <FaCheckCircle className="text-green-400" />;
            case 'rejected': return <FaTimesCircle className="text-red-400" />;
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
        return sortOrder === 'asc' ? <FaSortUp className="text-cyan-400" /> : <FaSortDown className="text-cyan-400" />;
    };

    const handleViewApplication = (application) => {
        setSelectedApplication(application);
        setShowModal(true);
    };

    const handleApprove = (appId) => {
        console.log('Approve application:', appId);
        fetch(`http://localhost:3000/applications/approve/${appId}`, {
            method: 'GET',
            headers : {
                'Content-Type': 'application/json'
            }
        })
        .then(res=>res.json())
        .then(data => setApply(data));
        console.log(apply);
        setShowModal(false);
    };

    const handleReject = (appId) => {
        console.log('Reject application:', appId);
        fetch(`http://localhost:3000/applications/reject/${appId}`, {
            method: 'GET',
            headers : {
                'Content-Type': 'application/json'
            }
        });
        setShowModal(false);
    };

    const stats = {
        total: applications.length,
        pending: applications.filter(a => a.status === 'pending').length,
        approved: applications.filter(a => a.status === 'approved').length,
        rejected: applications.filter(a => a.status === 'rejected').length
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }
    console.log(upload_file_path+applications[0].profile_photo);
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <FaClipboardList className="text-cyan-400" />
                        Seller Applications
                    </h1>
                    <p className="text-white/70">Review and manage seller applications</p>
                </div>
                <button className="btn bg-gradient-to-r from-cyan-500 to-cyan-700 hover:from-cyan-600 hover:to-cyan-800 text-white border-none shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold px-6">
                    <FaDownload className="mr-2" />
                    Export Applications
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Applications', value: stats.total, icon: <FaClipboardList />, gradient: 'from-cyan-500 to-cyan-700' },
                    { label: 'Pending Review', value: stats.pending, icon: <FaClock />, gradient: 'from-yellow-500 to-yellow-700' },
                    { label: 'Approved', value: stats.approved, icon: <FaCheckCircle />, gradient: 'from-green-500 to-green-700' },
                    { label: 'Rejected', value: stats.rejected, icon: <FaTimesCircle />, gradient: 'from-red-500 to-red-700' }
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                            <input
                                type="text"
                                placeholder="Search by ID, name, email, or store name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                        >
                            <option value="all" className="bg-gray-800">All Status</option>
                            <option value="pending" className="bg-gray-800">Pending</option>
                            <option value="approved" className="bg-gray-800">Approved</option>
                            <option value="rejected" className="bg-gray-800">Rejected</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Applications Table */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/10 border-b border-white/20">
                            <tr>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('id')} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors duration-300">
                                        App ID {getSortIcon('id')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('fullName')} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors duration-300">
                                        Applicant {getSortIcon('fullName')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('storeName')} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors duration-300">
                                        Store Name {getSortIcon('storeName')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Business Type</th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('status')} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors duration-300">
                                        Status {getSortIcon('status')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left">
                                    <button onClick={() => handleSort('submittedDate')} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors duration-300">
                                        Submitted {getSortIcon('submittedDate')}
                                    </button>
                                </th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentApplications.map((app) => (
                                <tr 
                                    key={app.id}
                                    className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                                >
                                    <td className="px-6 py-4">
                                        <span className="text-white font-mono font-bold group-hover:text-cyan-300 transition-colors duration-300">
                                            {app.id}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img 
                                                src={`http://localhost:3000/uploads/${app.profile_photo}`} 
                                                alt={app.full_name}
                                                className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                                            />
                                            <div>
                                                <p className="text-white font-semibold">{app.full_name}</p>
                                                <p className="text-white/50 text-xs">{app.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-white font-semibold">{app.store_name}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-white/70 text-sm">{app.business_type}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(app.status)} capitalize`}>
                                            {getStatusIcon(app.status)}
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-white/70 text-sm">{app.created_at}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handleViewApplication(app)}
                                                className="p-2 bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                title="View Details"
                                            >
                                                <FaEye />
                                            </button>
                                            {app.status === 'pending' && (
                                                <>
                                                    <button 
                                                        onClick={() => handleApprove(app.id)}
                                                        className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Approve"
                                                    >
                                                        <FaCheckCircle />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleReject(app.id)}
                                                        className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition-all duration-300 hover:scale-110"
                                                        title="Reject"
                                                    >
                                                        <FaTimesCircle />
                                                    </button>
                                                </>
                                            )}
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
                        Showing {indexOfFirstApplication + 1} to {Math.min(indexOfLastApplication, filteredApplications.length)} of {filteredApplications.length} applications
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300"
                        >
                            Previous
                        </button>
                        {[...Array(Math.min(5, totalPages))].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                    currentPage === i + 1
                                        ? 'bg-gradient-to-r from-cyan-500 to-cyan-700 text-white shadow-lg'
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

            {/* Application Detail Modal */}
            {showModal && selectedApplication && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-w-6xl w-full shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <FaClipboardList className="text-cyan-400" />
                                Application Details - {selectedApplication.id}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="text-white/70 hover:text-white text-3xl transition-colors duration-300">×</button>
                        </div>

                        {/* Application Status Banner */}
                        <div className={`mb-6 p-4 rounded-xl border ${
                            selectedApplication.status === 'approved' ? 'bg-green-500/10 border-green-500/50' :
                            selectedApplication.status === 'rejected' ? 'bg-red-500/10 border-red-500/50' :
                            'bg-yellow-500/10 border-yellow-500/50'
                        }`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {getStatusIcon(selectedApplication.status)}
                                    <div>
                                        <p className="text-white font-semibold capitalize">Status: {selectedApplication.status}</p>
                                        <p className="text-white/70 text-sm">Submitted: {selectedApplication.created_at}</p>
                                    </div>
                                </div>
                                {selectedApplication.status === 'rejected' && selectedApplication.rejectionReason && (
                                    <div className="flex items-center gap-2 text-red-300">
                                        <FaExclamationTriangle />
                                        <span className="text-sm">Reason: {selectedApplication.rejectionReason}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Left Column - Personal & Store Info */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Personal Information */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaUser className="text-blue-400" />
                                        Personal Information
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Full Name</p>
                                            <p className="text-white font-semibold">{selectedApplication.full_name}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Email</p>
                                            <p className="text-white">{selectedApplication.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Phone</p>
                                            <p className="text-white">{selectedApplication.phone}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Emergency Contact</p>
                                            <p className="text-white">{selectedApplication.emergency_contact || 'None'}</p>
                                        </div>
                                        <div className="md:col-span-2">
                                            <p className="text-white/50 text-xs mb-1">Address</p>
                                            <p className="text-white">{selectedApplication.present_address}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Store Information */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaStore className="text-purple-400" />
                                        Store Information
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Store Name</p>
                                            <p className="text-white font-bold text-lg">{selectedApplication.store_name}</p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-white/50 text-xs mb-1">Business Type</p>
                                                <p className="text-white">{selectedApplication.business_type}</p>
                                            </div>
                                            <div>
                                                <p className="text-white/50 text-xs mb-1">Website</p>
                                                {selectedApplication.website_link ? (
                                                    <a href={selectedApplication.website_link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline">
                                                        Visit Website
                                                    </a>
                                                ) : (
                                                    <p className="text-white">None</p>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Business Address</p>
                                            <p className="text-white">{selectedApplication.business_address}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Store Description</p>
                                            <p className="text-white/80 text-sm">{selectedApplication.store_description}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Product Information */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaBox className="text-orange-400" />
                                        Product Information
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Product Type</p>
                                            <p className="text-white">{selectedApplication.product_type}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Product Source</p>
                                            <p className="text-white">{selectedApplication.product_source}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Price Range</p>
                                            <p className="text-white">{selectedApplication.price_range}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Warranty</p>
                                            <p className="text-white">{selectedApplication.has_warranty}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Delivery Information */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaTruck className="text-green-400" />
                                        Delivery & Returns
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Preferred Courier</p>
                                            <p className="text-white">{selectedApplication.preferred_courier}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Delivery Area</p>
                                            <p className="text-white">{selectedApplication.delivery_area}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Return Policy</p>
                                            <p className="text-white">{selectedApplication.return_policy}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Handling Time</p>
                                            <p className="text-white">{selectedApplication.handling_time}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Bank Information */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaUniversity className="text-yellow-400" />
                                        Bank & Payment Information
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Account Holder</p>
                                            <p className="text-white">{selectedApplication.account_holder_name}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Bank Name</p>
                                            <p className="text-white">{selectedApplication.bank_name}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Branch</p>
                                            <p className="text-white">{selectedApplication.branch_name}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Account Number</p>
                                            <p className="text-white font-mono">{selectedApplication.account_number}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Mobile Wallet</p>
                                            <p className="text-white">{selectedApplication.mobile_wallet || 'None'}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">Wallet Number</p>
                                            <p className="text-white">{selectedApplication.mobile_wallet_number || 'None'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Documents & Verification */}
                            <div className="space-y-6">
                                {/* ID Verification */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                        <FaIdCard className="text-pink-400" />
                                        ID Verification
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">NID Number</p>
                                            <p className="text-white font-mono">{selectedApplication.nid_number}</p>
                                        </div>
                                        <div>
                                            <p className="text-white/50 text-xs mb-1">TIN/BIN</p>
                                            <p className="text-white font-mono">{selectedApplication.tin_bin || 'None'}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Profile Photo */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                                        <FaImage className="text-indigo-400" />
                                        Profile Photo
                                    </h3>
                                    <img 
                                        src={`http://localhost:3000/uploads/${selectedApplication.profile_photo}`} 
                                        alt="Profile"
                                        className="w-full h-48 object-contain rounded-lg shadow-lg"
                                    />
                                </div>

                                {/* Documents */}
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                                        <FaFileAlt className="text-red-400" />
                                        Uploaded Documents
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-white/70 text-xs mb-2">NID Front</p>
                                            <img 
                                                src={`http://localhost:3000/uploads/${selectedApplication.nid_front}`} 
                                                alt="NID Front"
                                                className="w-full h-32 object-contain rounded-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-white/70 text-xs mb-2">NID Back</p>
                                            <img 
                                                src={`http://localhost:3000/uploads/${selectedApplication.nid_back}`} 
                                                alt="NID Back"
                                                className="w-full h-32 object-contain rounded-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                                            />
                                        </div>
                                        {selectedApplication.trade_license && (
                                            <div>
                                                <p className="text-white/70 text-xs mb-2">Trade License</p>
                                                <img 
                                                    src={`http://localhost:3000/uploads/${selectedApplication.trade_license}`} 
                                                    alt="Trade License"
                                                    className="w-full h-32 object-contain rounded-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                                            />
                                        </div>)}
                                        <div>
                                            <p className="text-white/70 text-xs mb-2">Store Profile Photo</p>
                                            <img 
                                                src={`http://localhost:3000/uploads/${selectedApplication.store_profile_photo}`} 
                                                alt="Store Profile Photo"
                                                className="w-full h-32 object-contain rounded-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-white/70 text-xs mb-2">Store Banner Photo</p>
                                            <img 
                                                src={`http://localhost:3000/uploads/${selectedApplication.store_banner_photo}`} 
                                                alt="Store Banner Photo"
                                                className="w-full h-32 object-contain rounded-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        {selectedApplication.status === 'pending' && (
                            <div className="flex gap-3 mt-6 pt-6 border-t border-white/10">
                                <button 
                                    onClick={() => handleApprove(selectedApplication.id)}
                                    className="flex-1 btn bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white border-none shadow-lg"
                                >
                                    <FaCheckCircle className="mr-2" /> Approve Application
                                </button>
                                <button 
                                    onClick={() => handleReject(selectedApplication.id)}
                                    className="flex-1 btn bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white border-none shadow-lg"
                                >
                                    <FaTimesCircle className="mr-2" /> Reject Application
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminSellerApplications;