import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import PropertyBuyCards from '@/components/PropertyComponents/propertyCategoryDetails/PropertyBuyCards';
import useAxiosPublic from '@/hooks/useAxiosPublic';
import { ImageProvider2 } from '@/imageProvider/ImageProvider2';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { ScrollRestoration } from 'react-router-dom';

const PropertyBrowseListing = () => {
    const axiosPublic = useAxiosPublic();


    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        listing_type: '',
        furnished: '',
        status: '',
        price: '',

    });

    const { data: propertyData, refetch: refetchProperties } = useQuery({
        queryKey: ['propertyData', currentPage, filters],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                ...filters
            };

            console.log(params)


            // Remove empty filters
            Object.keys(params).forEach(key => {
                if (params[key] === '') {
                    delete params[key];
                }
            });


            const res = await axiosPublic.get(`/property/listing/all`, { params });
            return res?.data?.data;
        }
    })



    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const handleFilterChange = (newFilters) => {
        setCurrentPage(1);
        setFilters(newFilters);
    }

    return (
        <div>
            <ScrollRestoration />
            <CommonPageWrapper>
                <PropertyBuyCards
                    data={propertyData}
                    onPageChange={handlePageChange}
                    onFilterChange={handleFilterChange}
                    currentFilters={filters}
                    refetchAllProperties={refetchProperties}
                />
            </CommonPageWrapper>

        </div>
    );
};

export default PropertyBrowseListing;