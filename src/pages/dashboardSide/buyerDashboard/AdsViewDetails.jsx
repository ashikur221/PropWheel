import Title from '@/components/common/Title';
import React, { useState } from 'react';
import details1 from '@/assets/images/details1.png';
import details2 from '@/assets/images/details2.png';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DetailsImageBanner from '@/components/buyerDashboard/DetailsImageBanner';
import { CustomLocationIcon } from '@/lib/CustomIconPackages';
import PropertyDetails from '@/components/buyerDashboard/PropertyDetails';
import { Helmet } from 'react-helmet-async';
import { ScrollRestoration } from 'react-router-dom';

const AdsViewDetails = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showFullSpecs, setShowFullSpecs] = useState(false);

    const images = [
        details1,
        details2,
        details2,
        details2
    ];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };
    return (
        <div>
            <ScrollRestoration/>
            <Helmet>
                <title>FusionTech | Ads View Details</title>
            </Helmet>
            <h2 className="text-[24px] font-medium text-Dark my-2">
                John's Trailer Deals
            </h2>

            <div className="bg-white rounded-lg p-6">
                <Title level="title48">2025 VIKING Drop Deck Widener</Title>
                <p className="text-Grey my-5">Drop Deck-New</p>

                <div className="">
                    <div className=" gap-6 lg:gap-8">

                        {/* image gallery section  */}
                        <div className="">
                            <DetailsImageBanner />
                        </div>

                        {/* key points  */}
                        <PropertyDetails />
                    </div>
                </div>
            </div>


        </div>
    );
};

export default AdsViewDetails;