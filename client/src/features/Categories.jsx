import React, { useEffect, useState } from 'react';
import CategoryCard from './CategoryCard';
import { FaThLarge } from 'react-icons/fa';

const Categories = () => {
    const [Categories, setCategories] = useState([]);
    useEffect(() => {
        fetch('http://localhost:3000/categories')
        .then(res => res.json())
        .then(data => setCategories(data))
    }, []);
    console.log(Categories);
    return (
        <div className='px-8 py-12 max-w-7xl mx-auto'>
            {/* Professional section heading */}
            <div className='mb-10 text-center md:text-left'>
                <div className='flex items-center justify-center md:justify-start gap-4 mb-3'>
                    <div className='w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300'>
                        <FaThLarge className='text-white text-xl' />
                    </div>
                    <h2 className='text-white font-bold text-4xl md:text-5xl bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent'>
                        Categories
                    </h2>
                </div>
                <p className='text-white/70 text-lg font-light max-w-2xl mx-auto md:mx-0'>
                    Explore our diverse collection of products across multiple categories
                </p>
            </div>
            
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6'>
                {Categories.map((category, index) => (
                    <CategoryCard key={index} category={category} />
                ))}
            </div>
        </div>
    );
};

export default Categories;