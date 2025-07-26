import { slideInBottom } from "@/animation/animate";
import { motion } from "framer-motion";
import React from "react";
import { imageProvider } from "@/imageProvider/ImageProvider";
import Title from "@/components/common/Title";

const PropertyCategoryDetailsBanner = () => {
    return (
        <section className="relative w-full section-padding-x h-[350px] md:h-screen overflow-hidden">
            <img
                src={imageProvider.property1}
                alt="Banner"
                className="absolute top-0 left-0 w-full h-full object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

            {/* Text Content */}
            <div className="relative z-20 h-full flex flex-col justify-center items-center gap-4 text-white">
                <motion.div
                    variants={slideInBottom}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <Title level="title64" className="text-white my-2">
                        Browse the <span className="text-green-500">House</span>  on the Market
                    </Title>
                </motion.div>
            </div>
        </section>
    );
};

export default PropertyCategoryDetailsBanner;