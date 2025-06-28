import BuyBanner from "@/components/buyComponents/BuyBanner";
import BuyCards from "@/components/buyComponents/BuyCards";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import { useAuth } from "@/hooks/useAuth";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { buyData } from "@/utils/data";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { ScrollRestoration, useParams } from "react-router-dom";

const BuyDetailsPage = () => {
    const { id } = useParams();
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
    const axiosPublic = useAxiosPublic();

    const { data: categoryData, refetch: refetchAllVehicles } = useQuery({
        queryKey: ["categoryData", id, currentPage, filters],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                categoryId: id,
                ...filters
            };

            // Remove empty filters
            Object.keys(params).forEach(key => {
                if (params[key] === '') {
                    delete params[key];
                }
            });

            // console.log('params in buy details page', params)
            const res = await axiosPublic.get(`vehicle`, { params });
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
        <>
            <ScrollRestoration />
            <BuyBanner data={categoryData?.categoryHero} />
            <CommonPageWrapper>
                <BuyCards
                    data={categoryData}
                    onPageChange={handlePageChange}
                    onFilterChange={handleFilterChange}
                    currentFilters={filters}
                    refetchAllVehicles={refetchAllVehicles}
                />
            </CommonPageWrapper>
        </>
    )
}

export default BuyDetailsPage;