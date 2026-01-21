import React from 'react';
import { useContext } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import AuthContext from '../Context/AuthContext';
import { FaStar } from "react-icons/fa6";

const ViewDetails = () => {
    const {user} = useContext(AuthContext);
    const { id } = useParams();
    const [cart,setCart] = useState([]);
    const [product, setProduct] = useState();
    const [quantity, setQuantity] = useState(1);
    const [comments, setComments] = useState();
    const [total,setTotal] = useState([]);
    useEffect(() => {
        fetch(`http://localhost:3000/products/${id}`, {
            method: 'GET',
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data => setProduct(data))
    }, [id]);
    console.log(product);
    useEffect(() => {
        setCart(product);
    }, [product]);
    useEffect(() => {
        fetch(`http://localhost:3000/product/${id}/reviews`, {
            method: 'GET',
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data => setComments(data))
    }, [id]);
    console.log(id);
    console.log(comments);
    const handleQuantityChange = (type) => {
        if (type === 'increment') {
            setQuantity(quantity + 1);
        } else if (type === 'decrement' && quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleCart = () => {
        console.log(id);
        fetch('http://localhost:3000/cart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username: user.username, product_id: id, quantity: quantity }),
        });
    };
    const avgComent = () => {
        let s=0;
        comments?.map((comment)=>s+=comment.number_of_star);
        return (s/comments?.length).toFixed(1);
    }
    useEffect(()=>{
        fetch(`http://localhost:3000/product/${id}/ratings`, {
            method: 'GET',
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data => setTotal(data))
    }, [id]);
    console.log(total);
    const calprecent = (star) => (star/comments?.length)*100;
    console.log(cart);
    return (
        <div className="min-h-screen py-8 bg-[radial-gradient(circle,rgba(48,94,179,1)_18%,rgba(33,80,166,1)_73%)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {!product ? (
                    <div className="flex justify-center items-center h-96">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <div className="overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl mb-15">
                            {/* Product Image Section */}
                            <div className="flex justify-center items-center rounded-lg p-8">
                                <img
                                    src={product?.image}
                                    alt={product.name}
                                    className="max-w-full h-auto object-contain max-h-96 rounded-lg"
                                />
                            </div>

                            {/* Product Details Section */}
                            <div className="flex flex-col justify-center">
                                <div>
                                    <h1 className="text-4xl font-extrabold text-white mb-4">
                                        {product.title}
                                    </h1>
                                    
                                    <div className="mb-6">
                                        <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                                            {product.category}
                                        </span>
                                    </div>

                                    <div className="mb-6">
                                        <span className="text-3xl font-bold text-white">
                                            Price: ৳{product.price}
                                        </span>
                                    </div>
                                    {/* {product.stock !== undefined && (
                                        <div className="mb-6">
                                            <p className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                                            </p>
                                        </div>
                                    )} */}

                                    {/* Quantity Selector */}
                                    <div className="mb-6">
                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Quantity</h3>
                                        <div className="flex items-center space-x-4">
                                            <button
                                                onClick={() => handleQuantityChange('decrement')}
                                                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition duration-200"
                                                
                                            >
                                                -
                                            </button>
                                            <span className="text-xl font-semibold text-gray-800 w-12 text-center">
                                                {quantity}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange('increment')}
                                                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition duration-200"
                                                
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <Link to={`/${user.username}/cart/checkout`} state={[{ ...product, quantity }]}><button
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105"
                                    >
                                        Buy Now
                                    </button></Link>
                                    <button
                                        className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-300 hover:scale-105"
                                        onClick={handleCart}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Additional Information Section */}
                        <div className=" p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl mb-15">
                            <h2 className="text-2xl font-bold text-white mb-4">
                                Product Information
                            </h2>
                            <h2 className='text-white'>
                                {product.product_description}
                            </h2>
                        </div>

                        {/* Store Interface Section */}
                        <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl mb-15">
                            <h2 className="text-2xl font-bold text-white mb-6">
                                Sold By
                            </h2>
                            <div className="flex items-start space-x-6">
                                <div className="shrink-0">
                                    <img src={'http://localhost:3000/uploads/'+product.logo} alt={product.store_name || 'Official Store'} className="w-30 h-30 rounded-full bg-white object-contain" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        {product.store_name || 'Official Store'}
                                    </h3>
                                    <p className="text-gray-200 mb-4">
                                        {product.description || 'Quality products with excellent customer service'}
                                    </p>
                                    <div className="flex flex-wrap gap-4 mb-4">
                                        <div className="bg-white/20 rounded-lg px-4 py-2">
                                            <p className="text-sm text-gray-300">Products</p>
                                            <p className="text-lg font-bold text-white">{product.total_products || '100+'}</p>
                                        </div>
                                        <div className="bg-white/20 rounded-lg px-4 py-2">
                                            <p className="text-sm text-gray-300">Rating</p>
                                            <p className="text-lg font-bold text-white">{product.store_rating || '4.8'} ⭐</p>
                                        </div>
                                        <div className="bg-white/20 rounded-lg px-4 py-2">
                                            <p className="text-sm text-gray-300">Response Rate</p>
                                            <p className="text-lg font-bold text-white">{product.store_response_rate || '95%'}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Link to={`/store/${product.store_id}`}><button className="bg-white hover:bg-gray-100 text-blue-600 font-semibold py-2 px-6 rounded-lg transition duration-300">
                                            Visit Store
                                        </button></Link>
                                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300">
                                            Chat Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Comments Section */}
                        <div className=" p-8 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl">
                            <div className='mb-8'>
                                <h2 className="text-2xl font-bold text-white mb-4">
                                    Product Ratings
                                </h2>
                                <div className='flex gap-5'>
                                    <div className='flex flex-col gap-3 mb-6 justify-center'>
                                        <div className='flex items-end'>
                                            <h2 className='font-bold text-white text-5xl'>
                                                    {isNaN(avgComent()) ? '0.0' : avgComent()}
                                            </h2>
                                            <h2 className=' text-white text-3xl'>
                                                /5
                                            </h2>
                                        </div>
                                        <h2 className='text-white'>
                                            {comments?.length} reviews
                                        </h2>
                                    </div>
                                    <div className='flex flex-col gap-3'>
                                        <div className='flex items-center'>
                                            <div className='flex gap-1 mr-3'>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                            </div>
                                            <div className='flex w-40'>
                                                <div className="h-4 bg-yellow-400" style={{ width: `${calprecent(total.star5)}%` }}></div>
                                                <div className="h-4 bg-white" style={{ width: `${100-calprecent(total.star5)}%` }}></div>
                                            </div>
                                            <div className='ml-4 text-white'>
                                                {total.star5}
                                            </div>
                                        </div>
                                        <div className='flex items-center'>
                                            <div className='flex gap-1 mr-8'>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                            </div>
                                            <div className='flex w-40'>
                                                <div className="h-4 bg-yellow-400" style={{ width: `${calprecent(total.star4)}%` }}></div>
                                                <div className="h-4 bg-white" style={{ width: `${100-calprecent(total.star4)}%` }}></div>
                                            </div>
                                            <div className='ml-4 text-white'>
                                                {total.star4}
                                            </div>
                                        </div>
                                        <div className='flex items-center'>
                                            <div className='flex gap-1 mr-13'>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                            </div>
                                            <div className='flex w-40'>
                                                <div className="h-4 bg-yellow-400" style={{ width: `${calprecent(total.star3)}%` }}></div>
                                                <div className="h-4 bg-white" style={{ width: `${100-calprecent(total.star3)}%` }}></div>
                                            </div>
                                            <div className='ml-4 text-white'>
                                                {total.star3}
                                            </div>
                                        </div>
                                        <div className='flex items-center'>
                                            <div className='flex gap-1 mr-18'>
                                                <FaStar className='text-yellow-400'/>
                                                <FaStar className='text-yellow-400'/>
                                            </div>
                                            <div className='flex w-40'>
                                                <div className="h-4 bg-yellow-400" style={{ width: `${calprecent(total.star2)}%` }}></div>
                                                <div className="h-4 bg-white" style={{ width: `${100-calprecent(total.star2)}%` }}></div>
                                            </div>
                                            <div className='ml-4 text-white'>
                                                {total.star2}
                                            </div>
                                        </div>
                                        <div className='flex items-center'>
                                            <div className='mr-23'>
                                                <FaStar className='text-yellow-400'/>
                                            </div>
                                            <div className='flex w-40'>
                                                <div className="h-4 bg-yellow-400" style={{ width: `${calprecent(total.star1)}%` }}></div>
                                                <div className="h-4 bg-white" style={{ width: `${100-calprecent(total.star1)}%` }}></div>
                                            </div>
                                            <div className='ml-4 text-white'>
                                                {total.star1}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-6">
                                Customer Reviews ({comments?.length})
                            </h2>
                            <div className="space-y-4">
                                {comments?.map((comment) => (
                                    <div key={comment.id} className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6">
                                        <div className="flex items-start space-x-4">
                                            <img
                                                src={comment.userAvatar}
                                                alt={comment.userName}
                                                className="w-12 h-12 rounded-full"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h3 className="font-semibold text-white">
                                                        {comment.reviewer}
                                                    </h3>
                                                    <span className="text-sm text-gray-300">
                                                        {comment.date}
                                                    </span>
                                                </div>
                                                <p className="text-gray-200 leading-relaxed">
                                                    {comment.review_description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewDetails;