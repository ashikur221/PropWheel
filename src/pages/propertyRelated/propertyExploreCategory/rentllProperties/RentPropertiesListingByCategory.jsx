import { slideInBottom } from '@/animation/animate';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import Title from '@/components/common/Title';
import PropertyBuyCards from '@/components/PropertyComponents/propertyCategoryDetails/PropertyBuyCards';
import { useGetAllProperties } from '@/hooks/propertyHooks/PropertyHooks';
import useAxiosPublic from '@/hooks/useAxiosPublic';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { imageProvider } from '@/imageProvider/ImageProvider';
import { ImageProvider2 } from '@/imageProvider/ImageProvider2';
import { useQuery } from '@tanstack/react-query';
import { motion } from "framer-motion";
import React, { useState } from 'react';
import { ScrollRestoration, useParams } from 'react-router-dom';

const CategoryWisePropertyBanner = ({ title = "Category Wise Sell Properties", backgroundImage = ImageProvider2.sellBanner }) => {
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


const RentPropertiesListingByCategory = () => {

    const { id } = useParams();
    const axiosPublic = useAxiosPublic();


    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        listing_type: '',
        furnished: '',
        status: '',
        price: '',

    });

    const { data: propertyData, refetch: refetchProperties } = useQuery({
        queryKey: ['propertyData', currentPage, filters],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                ...filters
            };

            console.log(params)


            // Remove empty filters
            Object.keys(params).forEach(key => {
                if (params[key] === '') {
                    delete params[key];
                }
            });


            const res = await axiosPublic.get(`/property/listing/all?categoryId=${id}&listing_type=rent`, { params });
            return res?.data?.data;
        }
    })



    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const handleFilterChange = (newFilters) => {
        setCurrentPage(1);
        setFilters(newFilters);
    }
    return (
        <div>
            <ScrollRestoration />
            <CategoryWisePropertyBanner />
            <CommonPageWrapper>
                <PropertyBuyCards
                    data={propertyData}
                    onPageChange={handlePageChange}
                    onFilterChange={handleFilterChange}
                    currentFilters={filters}
                    refetchAllProperties={refetchProperties}
                />
            </CommonPageWrapper>
        </div>
    );
};

export default RentPropertiesListingByCategory;