import AboutBanner from '@/components/aboutComponents/AboutBanner';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import BuyOrSell from '@/components/homeComponents/BuyOrSell';
import ManageAdCard from '@/components/manageAds/ManageAdCard';
import ManageAdsBanner from '@/components/manageAds/ManageAdsBanner';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ScrollRestoration } from 'react-router-dom';

const ManageAds = () => {
    return (
        <div>
            <ScrollRestoration/>
            <Helmet>
                <title>Manage Ads</title>
            </Helmet>
            <ManageAdsBanner />
            <CommonPageWrapper>
                <ManageAdCard />
                <BuyOrSell/>
            </CommonPageWrapper>
        </div>
    );
};

export default ManageAds;