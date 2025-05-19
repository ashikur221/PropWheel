import AboutBanner from '@/components/aboutComponents/AboutBanner';
import AboutSection from '@/components/aboutComponents/AboutSection';
import ChooseSection from '@/components/aboutComponents/ChooseSection';
import ServiceSection from '@/components/aboutComponents/ServiceSection';
import WhoSection from '@/components/aboutComponents/WhoSection';
import OurClientSay from '@/components/homeComponents/OurClientSay';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const AboutPage = () => {
    return (
        <div>
            <ScrollRestoration />
            <AboutBanner />
            <AboutSection />
            <ServiceSection />
            <ChooseSection />
            <WhoSection />
            <OurClientSay />
        </div>
    );
};

export default AboutPage;