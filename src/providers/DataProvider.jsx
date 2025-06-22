import { DataContext } from '@/context';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

const DataProvider = ({ children }) => {
    const axiosSecure = useAxiosSecure();

    const { data: sellerCount, refetch: sellerCountRefetch } = useQuery({
        queryKey: ["sellerCount"],
        queryFn: async () => {
            const res = await axiosSecure.get("/seller/count");
            return res.data;
        }
    })

    // console.log(sellerCount);


    return (
        <DataContext.Provider >
            {children}
        </DataContext.Provider>
    );
};

export default DataProvider;