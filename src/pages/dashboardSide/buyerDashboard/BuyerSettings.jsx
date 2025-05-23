import ProfileTabs from '@/components/buyerDashboard/ProfileTabs';
import Title from '@/components/common/Title';
import React from 'react';

const BuyerSettings = () => {
    return (
        <div>
            <Title level={"title24"}>My Settings</Title>
            <ProfileTabs/>
        </div>
    );
};

export default BuyerSettings;