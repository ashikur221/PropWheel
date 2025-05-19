import AboutBanner from '@/components/aboutComponents/AboutBanner';
import AboutSection from '@/components/aboutComponents/AboutSection';
import ChooseSection from '@/components/aboutComponents/ChooseSection';
import ServiceSection from '@/components/aboutComponents/ServiceSection';
import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <AboutBanner/>
            <AboutSection/>
            <ServiceSection/>
            <ChooseSection/>
        </div>
    );
};

export default AboutPage;