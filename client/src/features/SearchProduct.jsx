import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import JustForYouCard from './JustForYouCard';

const SearchProduct = () => {
    const {query} = useParams();
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch(`http://localhost:3000/search/${query}`)
        .then(res => res.json())
        .then(data => setProducts(data))
    }, [query]);
    console.log(products);
    return (
        products.length==0 ? <p className='font-bold text-3xl mb-5 text-red-500'>No results found for "{query}"</p> : (<><div className='px-8 py-12 max-w-7xl mx-auto'>
            <p className='font-bold text-3xl mb-5 text-red-500'>Search Result for "{query}"</p>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {products.map((product, index) => (
                      <JustForYouCard key={index} product={product} />
                ))}
            </div>
        </div></>)
    );
};

export default SearchProduct;