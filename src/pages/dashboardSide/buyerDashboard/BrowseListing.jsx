import BuyCards from '@/components/buyComponents/BuyCards';
import BrowseListingComponents from '@/components/buyerDashboard/BrowseListingComponents';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';

const BrowseListing = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        keyword: '',
        subCategory: '',
        make: '',
        brand: '',
        price: '',
        weight: '',
        height: '',
        location: '',
        sortBy: ''
    });
    const axiosSecure = useAxiosSecure();

    const { data: categoryData, refetch: refetchAllVehicles } = useQuery({
        queryKey: ["categoryData", currentPage, filters],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                ...filters
            };

            // Remove empty filters
            Object.keys(params).forEach(key => {
                if (params[key] === '') {
                    delete params[key];
                }
            });

            // console.log('params in buy details page', params)
            const res = await axiosSecure.get(`vehicle`, { params });
            return res?.data?.data;
        }
    });

    console.log('categoryData', categoryData);

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const handleFilterChange = (newFilters) => {
        setCurrentPage(1);
        setFilters(newFilters);
    }

    return (
        <div>
            {/* <BrowseListingComponents /> */}
            <BuyCards
                data={categoryData}
                onPageChange={handlePageChange}
                onFilterChange={handleFilterChange}
                currentFilters={filters}
                refetchAllVehicles={refetchAllVehicles}
            />
        </div>
    );
};

export default BrowseListing;