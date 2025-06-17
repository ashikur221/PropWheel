import React from 'react';
import { Link } from 'react-router-dom';

const PageNotFound = () => {
    return (
        <div className='flex flex-col items-center gap-5 justify-center h-screen'>
            <p className="font-semibold text-2xl text-blue-700">404</p>
            <p className="text-4xl xmd:text-8xl font-semibold">Page not found</p>
            <Link to={'/'}>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Back to home</button>
            </Link>
        </div>
    );
};

export default PageNotFound;