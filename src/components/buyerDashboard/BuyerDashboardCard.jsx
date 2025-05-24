import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animate";
import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";

const cardData = [
    {
        img: imageProvider.bookmark,
        bg: "#F3FFDC",
        value: 5,
        label: "Saved Ads",
    },
    {
        img: imageProvider.mail,
        bg: "#FFEAE8",
        value: 5,
        label: "Unread Messages",
    },
    {
        img: imageProvider.view,
        bg: "#E2F4FF",
        value: 5,
        label: "Ads Viewed This Week",
    },
];

const BuyerDashboardCard = () => {
    return (
        <motion.div
            variants={SlideRight(0.2)}
            initial="initial"
            whileInView="animate"
            className="my-8 grid grid-cols-1 sm:grid-cols-2 xlg:grid-cols-5 gap-4 md:gap-5 justify-center"
        >
            {cardData.map((card, index) => (
                <div
                    key={index}
                    className="w-full max-w-[273px] mx-auto  bg-[#FFF] rounded-lg p-4 button-hover shadow-sm hover:shadow-md transition-shadow"
                >
                    <div className="flex items-start">
                        <img
                            className={`p-3 rounded-lg`}
                            style={{ backgroundColor: card.bg }}
                            src={card.img}
                            alt="icon"
                            width={48}
                            height={48}
                        />
                    </div>
                    <div className="mt-6 ml-2">
                        <p className="text-[32px] font-semibold text-Dark">
                            {card.value}
                        </p>
                        <p className="text-[#5A5C5F] text-sm md:text-base">
                            {card.label}
                        </p>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default BuyerDashboardCard;