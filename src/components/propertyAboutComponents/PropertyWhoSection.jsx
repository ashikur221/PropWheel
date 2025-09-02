import who from "@/assets/images/who.png";
import Button from "../common/Button";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SlideUp, Zooming } from "@/animation/animate";
import { useWhoWeAreData } from "@/hooks/useAboutUsData";
import SkeletonCard from "../contactComponents/SkeletonCard";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";
import { useWhoWeAreSection } from "@/hooks/propertyHooks/CMSHooks";
import { Link } from "react-router-dom";

const data = {
    "page": "aboutPage",
    "key": "whoWeAreSection",
    "sectionTitle": "Who we are",
    "sectionSubTitle": "Buying or selling a trailer has never been easier. Our platform is built to make the process simple, fast, and hassle-free. Just follow a few easy steps to get started and you're on your way.",
    "imageUrl": ImageProvider2.whoWeAre,
    "buttonText": "Know more about us",
    "stats": [
        {
            "title": "Buyer",
            "value": "500+",
            "_id": "683edd36af9692dcbe940a68"
        },
        {
            "title": "Seller",
            "value": "150+",
            "_id": "685a61a94972be36ce551b69"
        },
        {
            "title": "Years of experience",
            "value": "5+",
            "_id": "685a61a94972be36ce551b69"
        }
    ],
}


const PropertyWhoSection = () => {
    const { ref, inView } = useInView({ triggerOnce: true });
    const [startCount, setStartCount] = useState(false);

    useEffect(() => {
        if (inView) setStartCount(true);
    }, [inView]);

    const { sectionTitle, sectionSubTitle, imageUrl, buttonText, stats } =
        data || {};

    const { data: whoWeAreData, isLoading } = useWhoWeAreSection();



    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
            </div>
        );
    }


    return (
        <div className="">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Left Image */}
                <div className="w-full lg:w-[45%]">
                    <motion.img
                        variants={Zooming(0.4)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        src={whoWeAreData?.section?.backgroundContent}
                        alt="Who Section"
                        className="w-full h-full md:h-[60vh] object-cover rounded-2xl"
                    />
                </div>

                {/* Right Content */}
                <div className="w-full lg:w-[40%] space-y-6 ">
                    <motion.div
                        variants={SlideUp(0.1)}
                        initial="initial"
                        whileInView={"animate"}
                        viewport={{ once: true }}
                        className="text-right space-y-6"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold text-black" dangerouslySetInnerHTML={{ __html: whoWeAreData?.section?.title }}>
                        </h2>
                        <p className="text-grayText font-opensans text-sm md:text-base" dangerouslySetInnerHTML={{ __html: whoWeAreData?.section?.subtitle }}>
                        </p>
                        <Link to={"/property-layout/contact"}>
                            <Button className="bg-orange-400 text-white rounded !py-4">
                                Know more about us
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Counters */}
                    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                        {whoWeAreData?.steps?.map(({ value, key }, idx) => (
                            <motion.div
                                variants={Zooming(0.4)}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                                key={idx}
                                className="bg-[#f4f2f2] flex flex-col justify-center items-center py-8 rounded"
                            >
                                {startCount && (
                                    <CountUp
                                        className="text-2xl md:text-3xl font-bold text-black"
                                        start={0}
                                        end={parseInt(value)}
                                        duration={5}
                                        suffix="+"
                                    />
                                )}
                                <p className="text-sm md:text-base font-opensans" dangerouslySetInnerHTML={{ __html: key }}></p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyWhoSection;