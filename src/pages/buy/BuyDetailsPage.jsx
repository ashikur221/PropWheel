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
    const axiosSecure = useAxiosSecure();

    const { data: categoryData } = useQuery({
        queryKey: ["categoryData", id, currentPage],
        queryFn: async () => {
            const res = await axiosSecure.get(`vehicle?page=${currentPage}&limit=3&categoryId=${id}`);
            return res?.data?.data;
        }
    });

    // console.log('categoryData', categoryData);

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };
    return (
        <>
            <ScrollRestoration />
            <BuyBanner data={categoryData?.categoryHero} />
            <CommonPageWrapper>
                <BuyCards
                    data={categoryData}
                   
                    onPageChange={handlePageChange}
                />
            </CommonPageWrapper>
        </>
    )
}

export default BuyDetailsPage;