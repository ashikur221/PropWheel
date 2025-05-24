import BuyerMessage from '@/components/buyerDashboard/BuyerMessage';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const BuyerMessages = () => {
    return (
        <div>
            <ScrollRestoration/>
            <h3 className="text-[24px] font-medium text-Dark ">Messages</h3>
            <BuyerMessage />
        </div>
    );
};

export default BuyerMessages;