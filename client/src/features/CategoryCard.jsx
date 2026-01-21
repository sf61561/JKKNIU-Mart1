import React from 'react';
import { 
    FaTshirt, FaLaptop, FaHome, FaBook, FaGamepad, 
    FaDumbbell, FaShoppingCart, FaBaby, FaPaw, FaCar,
    FaGem, FaBriefcase, FaCouch, FaSpa, FaHeartbeat
} from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

// Exact mapping of category names to icons
const categoryIconMap = {
    'Electronics': <FaLaptop />,
    'Fashion': <FaTshirt />,
    'Home & Kitchen': <FaHome />,
    'Beauty & Personal Care': <FaSpa />,
    'Sports & Outdoors': <FaDumbbell />,
    'Books': <FaBook />,
    'Toys & Games': <FaGamepad />,
    'Health & Wellness': <FaHeartbeat />,
    'Automotive': <FaCar />,
    'Jewelry & Accessories': <FaGem />,
    'Office Supplies': <FaBriefcase />,
    'Pet Supplies': <FaPaw />,
    'Baby Products': <FaBaby />,
    'Furniture': <FaCouch />,
    'Groceries': <FaShoppingCart />
};

// Get category icon with exact match
const getCategoryIcon = (categoryName) => {
    return categoryIconMap[categoryName] || <FaShoppingCart />;
};

const CategoryCard = ({category}) => {
    return (
        <NavLink to={`/category/${category.name}`} className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 ease-out hover:scale-105 hover:bg-white/20 cursor-pointer">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-purple-600/0 group-hover:from-blue-400/20 group-hover:to-purple-600/20 transition-all duration-500"></div>
            {/* Content container */}
            <div className="relative z-10 p-6 flex flex-col items-center justify-center space-y-4">
                {/* Icon container with animation */}
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-4xl shadow-lg transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 ease-out">
                    <div className="transform group-hover:rotate-[-12deg] transition-transform duration-500">
                        {getCategoryIcon(category.name)}
                    </div>
                </div>
                
                {/* Category name */}
                <h3 className="text-white font-bold text-xl text-center group-hover:text-blue-200 transition-colors duration-300">
                    {category.name}
                </h3>
                
                {/* Animated arrow indicator */}
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-white text-sm font-medium">Explore →</span>
                </div>
            </div>
            
            {/* Animated border effect */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-500 ease-out"></div>
        </NavLink>
    );
};

export default CategoryCard;