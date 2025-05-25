import AboutBanner from '@/components/aboutComponents/AboutBanner';
import AboutSection from '@/components/aboutComponents/AboutSection';
import ChooseSection from '@/components/aboutComponents/ChooseSection';
import ServiceSection from '@/components/aboutComponents/ServiceSection';
import WhoSection from '@/components/aboutComponents/WhoSection';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import BuyOrSell from '@/components/homeComponents/BuyOrSell';
import OurClientSay from '@/components/homeComponents/OurClientSay';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const AboutPage = () => {
    return (
        <div>
            <ScrollRestoration />
            <AboutBanner />
            <CommonPageWrapper>
                <AboutSection />
                {/* <ServiceSection /> */}
            </CommonPageWrapper>
            <ChooseSection />
            <CommonPageWrapper>
                <WhoSection />
            </CommonPageWrapper>
            <OurClientSay />
            <CommonPageWrapper>
                <BuyOrSell />
            </CommonPageWrapper>
        </div>
    );
};

export default AboutPage;