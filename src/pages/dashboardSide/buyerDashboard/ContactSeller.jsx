import { useAuth } from '@/hooks/useAuth';
import { CustomBookMarkIcon } from '@/lib/CustomIconPackages';
import React from 'react';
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
                        <Link to={'/buyer-dashboard/ads-view-details'}>
                            <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium">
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

const ContactSeller = () => {
    const { reusableCards } = useAuth();
    return (
        <div>
            <p className="text-[24px] font-medium text-Dark">John's Trailer Deals</p>
            <div className="bg-white rounded-lg p-6 mt-16">
                <div className="grid grid-cols-2 gap-5">
                    <p className="">Seller Name: Lorem ipsum dolor </p>
                    <p className="">Seller Since: Lorem ipsum dolor </p>
                    <p className="">Location: Lorem ipsum dolor </p>
                    <p className="">Email: Lorem ipsum dolor </p>
                </div>

                <div className="mt-14">
                    <p className="font-bold">Available Listing</p>

                    <div className="grid grid-cols-1 xmd:grid-cols-2 xlg:grid-cols-3 gap-4 mt-4">
                        {Array(3)
                            .fill(null)
                            .map((_, index) => (
                                <SavedAdsCard key={index} reusableCards={reusableCards} />
                            ))}
                    </div>
                </div>

                <div className="flex justify-center gap-5">
                    <Link to={'/buyer-dashboard/browse-listing'}>
                        <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium">
                            View Listing
                        </button>
                    </Link>
                    <button className="bg-[#015289] text-sm font-semibold text-white px-2 py-[10px] rounded-lg">Message Seller</button>
                </div>
            </div>
        </div>
    );
};

export default ContactSeller;