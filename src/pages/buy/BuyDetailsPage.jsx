import BuyBanner from "@/components/buyComponents/BuyBanner";
import BuyCards from "@/components/buyComponents/BuyCards";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import { buyData } from "@/utils/data";
import React, { useEffect, useState } from "react";
import { ScrollRestoration, useParams } from "react-router-dom";

const BuyDetailsPage = () => {
    const { category } = useParams();
    const [data, setData] = useState([]);
    console.log(category);
    useEffect(() => {
        if (category) {
            setData(buyData[category]);
        }
    }, [category])

    console.log(data)
    return (
        <>
            <ScrollRestoration />
            <BuyBanner data={data} />
            <CommonPageWrapper>
                <BuyCards data={data} />
            </CommonPageWrapper>
        </>
    );
};

export default BuyDetailsPage;