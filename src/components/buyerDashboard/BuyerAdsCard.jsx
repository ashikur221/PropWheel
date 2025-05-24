import { SlideUp } from "@/animation/animate";
import { AuthContext } from "@/context";
import { ArrowLeft, ArrowRight, Edit, Eye, Mail } from "lucide-react";
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";


const SingleCard = ({ reusableCards }) => {
    return (
        <div

            className="bg-[#F4F2F2] rounded-lg mb-6 hover:scale-95 transform transition-all duration-300 ease-in-out relative"
        >
            <img className="w-full " src={reusableCards.image} alt="image" />

            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                    <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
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

const BuyerAdsCard = () => {
    const { reusableCards } = useAuth();
    return (
        <motion.div
            variants={SlideUp(0.2)}
            initial="initial"
            whileInView="animate"
            className="p-6"
        >
            <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">My Ads</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {Array(6)
                    .fill(null)
                    .map((_, index) => (
                        <SingleCard key={index} reusableCards={reusableCards} />
                    ))}
            </div>
            <div className="flex justify-center items-center gap-5 my-6">
                <div className="bg-Primary p-3.5 rounded-xl cursor-pointer">
                    <ArrowLeft className="text-[#FFF]" />
                </div>
                <div className="border border-Primary p-3 rounded-xl cursor-pointer">
                    <ArrowRight className="text-Primary" />
                </div>
            </div>
        </motion.div>
    );
};

export default BuyerAdsCard;