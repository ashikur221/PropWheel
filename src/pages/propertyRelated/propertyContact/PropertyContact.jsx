import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import PropertyContactBanner from '@/components/PropertyComponents/propertyContact/PropertyContactBanner';
import PropertyContactForm from '@/components/PropertyComponents/propertyContact/PropertyContactForm';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const PropertyContact = () => {
    return (
        <div>
            <ScrollRestoration />
            <PropertyContactBanner />
            <CommonPageWrapper>
                <PropertyContactForm />
            </CommonPageWrapper>
        </div>
    );
};

export default PropertyContact;