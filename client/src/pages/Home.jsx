import React from 'react';
import Slider from '../features/Slider';
import Categories from '../features/Categories';
import JustForYou from '../features/JustForYou';

const Home = () => {
    return (
        <div className='flex flex-col gap-15'>
            <Slider />
            <Categories/>
            <JustForYou />
        </div>
    );
};

export default Home;