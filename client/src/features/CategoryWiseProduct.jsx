import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import JustForYouCard from './JustForYouCard';

const CategoryWiseProduct = () => {
    const {category} = useParams();
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch(`http://localhost:3000/products/category/${category}`)
        .then(res => res.json())
        .then(data => setProducts(data))
    }, [category]);
    console.log(products);
    return (
        <div className='px-8 py-12 max-w-7xl mx-auto'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {products.map((product, index) => (
                      <JustForYouCard key={index} product={product} />
                ))}
            </div>
        </div>
    );
};

export default CategoryWiseProduct;