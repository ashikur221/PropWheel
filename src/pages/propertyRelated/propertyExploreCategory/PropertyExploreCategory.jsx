import { slideInBottom } from '@/animation/animate';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import Title from '@/components/common/Title';
import PropertyExploreBanner from '@/components/PropertyComponents/exploreCategory/PropertyExploreBanner';
import PropertyExploreCat from '@/components/PropertyComponents/exploreCategory/PropertyExploreCat';
import { useBuyHeroPropertyData } from '@/hooks/propertyHooks/CMSHooks';
import { imageProvider } from '@/imageProvider/ImageProvider';
import React from 'react';
import { motion } from "framer-motion";
import { ScrollRestoration } from 'react-router-dom';



const PropertyBuyCategoryBanner = ({ title, backgroundImage }) => {
    return (
        <section className="relative w-full section-padding-x h-[350px] md:h-screen overflow-hidden">
            <img
                src={backgroundImage}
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
                        <p className='text-white' dangerouslySetInnerHTML={{ __html: title }}></p>
                    </Title>
                </motion.div>
            </div>
        </section>
    )
}


const PropertyExploreCategory = () => {

    const { data } = useBuyHeroPropertyData();

    return (
        <div>
            <ScrollRestoration />
            <PropertyBuyCategoryBanner title={data?.title} backgroundImage={data?.backgroundContent} />
            <CommonPageWrapper>
                <PropertyExploreCat />
            </CommonPageWrapper>
        </div>
    );
};

export default PropertyExploreCategory;