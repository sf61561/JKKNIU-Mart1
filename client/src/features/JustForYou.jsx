import React, { useEffect, useState } from 'react';
import JustForYouCard from './JustForYouCard';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const JustForYou = () => {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    useEffect(() => {
        fetch('http://localhost:3000/products')
        .then(res=>res.json())
        .then(data => setProducts(data))
    }, []);

    // Pagination calculations
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(products.length / productsPerPage);

    // Generate page numbers to display (max 5 pages)
    const getPageNumbers = () => {
        const pages = [];
        const maxPagesToShow = 5;
        
        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= maxPagesToShow; i++) {
                    pages.push(i);
                }
            } else if (currentPage >= totalPages - 2) {
                for (let i = totalPages - maxPagesToShow + 1; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                for (let i = currentPage - 2; i <= currentPage + 2; i++) {
                    pages.push(i);
                }
            }
        }
        return pages;
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className='px-8 py-12 max-w-7xl mx-auto'>
            {/* Professional section heading */}
            <div className='mb-10 text-center md:text-left'>
                <div className='flex items-center justify-center md:justify-start gap-4 mb-3'>
                    <div className='w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300'>
                        <FaStar className='text-white text-xl' />
                    </div>
                    <h2 className='text-white font-bold text-4xl md:text-5xl bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent'>
                        Just For You
                    </h2>
                </div>
                <p className='text-white/70 text-lg font-light max-w-2xl mx-auto md:mx-0'>
                    Handpicked products curated specially for you
                </p>
            </div>
            
            {/* Products Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12'>
                {currentProducts?.map((product, index) => (
                    <JustForYouCard key={index} product={product} />
                ))}
            </div>

            {/* Professional Pagination */}
            {totalPages > 1 && (
                <div className='bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-6'>
                    <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
                        {/* Results Info */}
                        <div className='text-white/70 text-sm font-medium'>
                            Showing <span className='text-white font-bold'>{indexOfFirstProduct + 1}</span> to{' '}
                            <span className='text-white font-bold'>{Math.min(indexOfLastProduct, products.length)}</span> of{' '}
                            <span className='text-white font-bold'>{products.length}</span> products
                        </div>

                        {/* Pagination Controls */}
                        <div className='flex items-center gap-2'>
                            {/* Previous Button */}
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className='px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl hover:scale-105 disabled:hover:scale-100'
                            >
                                <FaChevronLeft className='text-sm' />
                                <span className='hidden sm:inline'>Previous</span>
                            </button>

                            {/* Page Numbers */}
                            <div className='flex gap-2'>
                                {getPageNumbers().map((pageNumber) => (
                                    <button
                                        key={pageNumber}
                                        onClick={() => handlePageChange(pageNumber)}
                                        className={`w-10 h-10 rounded-xl font-bold transition-all duration-300 shadow-lg ${
                                            currentPage === pageNumber
                                                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-xl scale-110'
                                                : 'bg-white/10 hover:bg-white/20 text-white hover:scale-105'
                                        }`}
                                    >
                                        {pageNumber}
                                    </button>
                                ))}
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className='px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl hover:scale-105 disabled:hover:scale-100'
                            >
                                <span className='hidden sm:inline'>Next</span>
                                <FaChevronRight className='text-sm' />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JustForYou;