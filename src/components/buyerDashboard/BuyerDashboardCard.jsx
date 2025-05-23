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
            className="my-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5"
        >
            {cardData.map((card, index) => (
                <div
                    key={index}
                    className="w-[273px] h-[173px] bg-[#FFF] rounded-lg p-4 button-hover"
                >
                    <img
                        className={`p-3 rounded-lg m-2`}
                        style={{ backgroundColor: card.bg }}
                        src={card.img}
                        alt="icon"
                    />
                    <p className="ml-2 text-[#5A5C5F] mt-8">
                        <span className="text-[32px] font-semibold text-Dark">
                            {card.value}
                        </span>{" "}
                        {card.label}
                    </p>
                </div>
            ))}
        </motion.div>
    );
};

export default BuyerDashboardCard;