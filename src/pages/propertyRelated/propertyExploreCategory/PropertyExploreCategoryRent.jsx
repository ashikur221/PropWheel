import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import PropertyExploreBanner from '@/components/PropertyComponents/exploreCategory/PropertyExploreBanner';
import PropertyExploreCat from '@/components/PropertyComponents/exploreCategory/PropertyExploreCat';
import React from 'react';

const PropertyExploreCategoryRent = () => {
    return (
        <div>
            <PropertyExploreBanner title="All Property for Rent" />
            <CommonPageWrapper>
                <PropertyExploreCat />
            </CommonPageWrapper>
        </div>
    );
};

export default PropertyExploreCategoryRent;