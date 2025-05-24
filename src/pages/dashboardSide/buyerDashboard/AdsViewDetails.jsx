import Title from '@/components/common/Title';
import React, { useState } from 'react';
import details1 from '@/assets/images/details1.png';
import details2 from '@/assets/images/details2.png';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
            <h2 className="text-[24px] font-medium text-Dark my-2">
                John's Trailer Deals
            </h2>

            <div className="bg-white rounded-lg p-6">
                <Title level="title48">2025 VIKING Drop Deck Widener</Title>
                <p className="text-Grey my-5">Drop Deck-New</p>

                <div className="">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {/* Image Gallery */}
                        <div className="lg:col-span-2 order-1 lg:order-1">
                            <div className="relative mb-4">
                                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                                    <img
                                        src={images[currentImageIndex]}
                                        alt="Truck"
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1.5 sm:p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                                    >
                                        <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1.5 sm:p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                                    >
                                        <ChevronRight size={16} className="sm:w-5 sm:h-5" />
                                    </button>
                                    <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs sm:text-sm">
                                        {currentImageIndex + 1}/{images.length}
                                    </div>
                                </div>
                            </div>

                            {/* Thumbnail Gallery */}
                            <div className="grid grid-cols-4 gap-1 sm:gap-2">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentImageIndex(index)}
                                        className={`aspect-square bg-gray-200 rounded-lg overflow-hidden border-2 transition-colors ${currentImageIndex === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`Truck view ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default AdsViewDetails;