import BuyerAdsCard from '@/components/buyerDashboard/BuyerAdsCard';
import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animate";

const SavedAds = () => {
    const [isAds, setIsAds] = useState(false);
    return (
        <div>
            <ScrollRestoration />
            {isAds === false ? (
                <div className="w-full h-[80vh] flex justify-center items-center text-center">
                    <div>
                        <motion.h2
                            variants={SlideRight(0.2)}
                            initial="initial"
                            whileInView="animate"
                            className="text-[24px] font-medium mb-4"
                        >
                            You haven’t saved any ads yet!
                        </motion.h2>
                        <p className="text-[16px] my-4 font-medium">
                            🛻 Start browsing to find your next ride. When you see something
                            you like, just tap 'Save Ad'!
                        </p>
                        <button
                        onClick={() => setIsAds(true)}
                        className="bg-Primary text-[#FFF] px-[16px] py-[10px] rounded-lg button-hover">
                            Create New ads
                        </button>
                    </div>
                </div>
            ) : (
                <BuyerAdsCard />
            )}
        </div>
    );
};

export default SavedAds;