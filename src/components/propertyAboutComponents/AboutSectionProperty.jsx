import React from "react";

import { motion } from "framer-motion";
import { SlideLeft, Zooming } from "@/animation/animate";
import { useAboutUsData1 } from "@/hooks/useAboutUsData";
import DOMPurify from 'dompurify';
import SkeletonCard from "../contactComponents/SkeletonCard";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";
import Title from "../common/Title";
import { useAboutUsSection } from "@/hooks/propertyHooks/CMSHooks";




const AboutSectionProperty = () => {
    const { data, isLoading } = useAboutUsSection();
    
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
            </div>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row justify-between gap-10 md:gap-16 items-center ">
            {/* Image Grid Section */}
            <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                <div className="flex flex-row gap-4 md:gap-6 justify-between">
                    <div className="flex-1">
                        <motion.img
                            variants={Zooming(0.4)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={data.image1Url}
                            className="rounded w-full h-full md:h-[32vh] object-cover"
                            alt="About illustration 1"
                        />
                    </div>
                    <div className="flex-1">
                        <motion.img
                            variants={Zooming(0.4)}
                            initial="initial"
                            whileInView={"animate"}
                            viewport={{ once: true }}
                            src={data.image2Url}
                            className="rounded w-full h-full md:h-[32vh] object-cover"
                            alt="About illustration 2"
                        />
                    </div>
                </div>
                <div className="w-full">
                    <motion.img
                        variants={Zooming(0.4)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        src={data.image3Url}
                        className="rounded w-full h-full md:h-[32vh] object-cover"
                        alt="About illustration 3"
                    />
                </div>
            </div>

            {/* Text Content Section */}
            <div className="w-full lg:w-1/2">
                <Title
                    level={"title48"}
                    className="mb-3 lg:mb-7 text-center md:text-left"
                >
                    {data.sectionTitle}
                </Title>
                <motion.div
                    variants={SlideLeft(0.4)}
                    initial="initial"
                    whileInView={"animate"}
                    viewport={{ once: true }}
                    className="text-grayText font-opensans space-y-5 md:space-y-6 text-justify md:text-left"
                >
                    <span>
                        <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data?.description) }} />
                    </span>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutSectionProperty;