import React from 'react';
import { useContext } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import AuthContext from '../Context/AuthContext';

const JustForYouCard = ({product}) => {
    console.log(product.product_id);
    const {user} = useContext(AuthContext);
    const handleaddtocart = () =>{
        fetch('http://localhost:3000/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: user.username, product_id: product.product_id, quantity: 1 }),
        });
    }
    return (
        <div className='group relative flex flex-col bg-white/15 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out overflow-hidden cursor-pointer border border-white/20 h-140'>
            {/* Product Image Container */}
            <div className='relative overflow-hidden bg-white/10 rounded-t-2xl object-contain'>
                <img 
                    src={product.image} 
                    alt={product.title} 
                    className='w-full h-64 object-cover'
                />
            </div>

            {/* Product Details */}
            <div className='p-5 flex flex-col flex-grow'>
                {/* Product Title */}
                <h3 className='font-bold text-xl text-white mb-2 line-clamp-2 truncate w-48'>
                    {product.title}
                </h3>

                {/* Category */}
                {product.category && (
                    <p className='text-white/70 text-sm mb-3 font-medium'>
                        {product.category}
                    </p>
                )}

                {/* Price */}
                <div className='mb-4'>
                    <span className='text-2xl font-bold text-white'>৳{product.price}</span>
                </div>

                {/* Spacer to push buttons to bottom */}
                <div className='flex-grow'></div>

                {/* Action Buttons - Stacked Vertically */}
                <div className='flex flex-col gap-3 mt-auto'>
                    <NavLink to={`/product/${product.product_id}`}><button className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105'>
                        View Details
                    </button></NavLink>
                    <button onClick={handleaddtocart} className='w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg'>
                        <FaShoppingCart />
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JustForYouCard;