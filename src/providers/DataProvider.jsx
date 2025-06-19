import { DataContext } from '@/context';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

const DataProvider = ({ children }) => {
    const axiosSecure = useAxiosSecure();

    
    return (
        <DataContext.Provider >
            {children}
        </DataContext.Provider>
    );
};

export default DataProvider;