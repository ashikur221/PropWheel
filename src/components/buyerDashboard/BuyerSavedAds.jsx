import { SlideUp } from '@/animation/animate';
import { useAuth } from '@/hooks/useAuth';
import React from 'react';
import { motion } from "framer-motion";
import { Bookmark, Edit, Eye, Mail } from 'lucide-react';
import { CustomBookMarkIcon } from '@/lib/CustomIconPackages';
import { Link } from 'react-router-dom';


const SavedAdsCard = ({ reusableCards }) => {
    return (
        <div

            className="bg-white border rounded-lg mb-6 hover:scale-95 transform transition-all duration-300 ease-in-out relative"
        >
            <img
                className="w-full "
                src={reusableCards.image}
                alt="image"
            />


            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                    <h2 className="text-[#191919] text-base font-medium text-center sm:text-left">
                        {reusableCards.title}
                    </h2>
                    <div className="flex items-center gap-4 font-light">
                        <p className="font-bold">$99,000*</p>
                    </div>
                </div>
                <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                    {reusableCards.type}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
                    <div className="flex gap-5">
                        <Link to={'/buyer-dashboard/contact-seller'}>
                            <button className="bg-[#015289] text-sm font-semibold text-white px-2 py-[10px] rounded-lg cursor-pointer">Contact Seller</button>
                        </Link>
                        <Link to={'/buyer-dashboard/ads-view-details'}>
                            <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                                View Details
                            </button>
                        </Link>
                    </div>
                    <div className="flex items-center gap-1">
                        <CustomBookMarkIcon />
                        save
                    </div>
                </div>
            </div>
        </div>
    )
}

const BuyerSavedAds = () => {
    const { reusableCards } = useAuth();

    return (
        <div>
            <div

                className="w-full  bg-[#FFFFFF] p-5 rounded-lg"
            >
                <div className="flex justify-between">

                    <h2 className="text-[20px] font-medium text-Dark my-2">
                        Your Saved Ads
                    </h2>
                    <button className="bg-[#015289] text-sm text-white px-4 cursor-pointer rounded-lg">View all Saved ads</button>
                </div>
                <div className="grid grid-cols-1 xmd:grid-cols-2 xlg:grid-cols-3 gap-4 mt-4">
                    {Array(3)
                        .fill(null)
                        .map((_, index) => (
                            <SavedAdsCard key={index} reusableCards={reusableCards} />
                        ))}
                </div>
            </div>



        </div>
    );
};

export default BuyerSavedAds;