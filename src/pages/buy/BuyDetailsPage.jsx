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
    const [data, setData] = useState([]);
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();

    // console.log(user);
    // console.log(id);


    const { data: categoryData } = useQuery({
        queryKey: ["categoryData", id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/vehicle?categoryId=${id}`);
            return res?.data?.data;
        }
    })

    console.log('All category related data', categoryData);
    return (
        <>
            <ScrollRestoration />
            <BuyBanner data={categoryData?.categoryHero} />
            <CommonPageWrapper>
                <BuyCards data={categoryData} />
            </CommonPageWrapper>
        </>
    );
};

export default BuyDetailsPage;