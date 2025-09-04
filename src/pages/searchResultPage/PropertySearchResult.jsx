import { slideInBottom } from '@/animation/animate';
import Title from '@/components/common/Title';
import { ImageProvider2 } from '@/imageProvider/ImageProvider2';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import PropertyBuyCards from '@/components/PropertyComponents/propertyCategoryDetails/PropertyBuyCards';
import SearchPropertyBuyCards from '@/components/PropertyComponents/propertyCategoryDetails/SearchPropertyBuyCards';


const PropertySearchResultBanner = ({ title = "Search Result", backgroundImage = ImageProvider2.sellBanner }) => {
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

const PropertySearchResult = () => {
    const location = useLocation();
    const [currentPage, setCurrentPage] = useState(1);

    const data = location?.state;
    console.log(data);
    const axiosSecure = useAxiosSecure();

    const [filters, setFilters] = useState({
        listing_type: '',
        // furnished: '',
        status: '',
        price: '',

    });
    const { data: searchResult, refetch } = useQuery({
        queryKey: ['searchResult', data, currentPage, filters],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                ...data,
                ...filters
            }
            console.log('params in search result page', params)
            const res = await axiosSecure.get('/property/listing/all', { params });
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

    console.log('searchResult in search result page', searchResult);

    return (
        <div>
            <PropertySearchResultBanner />
            <CommonPageWrapper>
                <SearchPropertyBuyCards
                    data={searchResult}
                    onPageChange={handlePageChange}
                    onFilterChange={handleFilterChange}
                    currentFilters={filters}
                    refetchAllProperties={refetch}
                />
            </CommonPageWrapper>
        </div>
    );
};

export default PropertySearchResult;