import AboutBanner from '@/components/aboutComponents/AboutBanner';
import AboutSection from '@/components/aboutComponents/AboutSection';
import ServiceSection from '@/components/aboutComponents/ServiceSection';
import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <AboutBanner/>
            <AboutSection/>
            <ServiceSection/>
        </div>
    );
};

export default AboutPage;