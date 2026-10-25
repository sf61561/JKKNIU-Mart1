import React, { useContext } from 'react';
import Slider from '../features/Slider';
import Categories from '../features/Categories';
import JustForYou from '../features/JustForYou';
import AuthContext from '../Context/AuthContext';
import { Navigate } from 'react-router-dom';

const Home = () => {
    const { user, userType } = useContext(AuthContext);

    // If logged in as admin, automatically redirect to admin panel
    if (userType === 'admin' || user?.user_type === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return (
        <div className='flex flex-col gap-15'>
            <Slider />
            <Categories/>
            <JustForYou />
        </div>
    );
};

export default Home;
