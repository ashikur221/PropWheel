import BuyBanner from '@/components/buyComponents/BuyBanner';
import BuyCards from '@/components/buyComponents/BuyCards';
import { CommonPageWrapper } from '@/components/common/CommonPageWrapper';
import Pagination from '@/components/common/Pagination';
import { Bookmark, Camera } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import truck from '@/assets/images/truck.png'
import toast from 'react-hot-toast';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import SellerContactPopup from '../dashboardSide/buyerDashboard/SellerContactPopup';

const SearchResultPage = () => {
    const location = useLocation();
    const axiosSecure = useAxiosSecure();
    const [currentPage, setCurrentPage] = useState(1);

    const data = location?.state;

    // console.log(data)

    const { data: searchResult, refetch } = useQuery({
        queryKey: ['searchResult', data, currentPage],
        queryFn: async () => {
            const params = {
                page: currentPage,
                limit: 3,
                ...data
            }
            const res = await axiosSecure.get(`/vehicle`, { params });
            return res?.data?.data;
        }
    })

    console.log('Search Result', searchResult);

    const bannerData = {
        image: truck,
        title: "Search Result",
        subTitle: "Your search results are here"
    }

    const saveAddsFunction = async (id, state) => {
        const payload = { itemId: id };
        const toastId = toast.loading(state ? "Removing..." : "Saving...");
        try {
            console.log('State', state)
            const res = state ? await axiosSecure.delete(`/save/${id}`) :
                await axiosSecure.post('/save', payload);
            // const res = await axiosSecure.delete(`/save`, payload);
            if (res) {
                toast.success(res?.data?.message, { id: toastId });
                refetch();
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message, { id: toastId });
        }
    }
    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };
    return (
        <div>
            <div className="">
                <BuyBanner data={bannerData} />
            </div>
            <CommonPageWrapper>

                <div className="w-full mx-auto lg:w-[56%]">

                    {searchResult?.vehicles?.length > 0 ? (
                        <>
                            {searchResult?.vehicles?.map((card, index) => (
                                <div
                                    key={index}
                                    className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden"
                                >
                                    {/* <img
                                className="w-full  hover:scale-105 transform transition-all duration-300 ease-in-out"
                                src={card?.imageUrls[0]}
                                alt="image"
                            /> */}
                                    <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                                        <div className="overflow-hidden mb-3">
                                            {
                                                card?.imageUrls?.length > 0 &&
                                                <img
                                                    className="w-full  hover:scale-105 transform transition-all duration-300 ease-in-out"
                                                    src={card?.imageUrls[0]}
                                                    alt="image"
                                                />
                                            }
                                        </div>
                                        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">

                                            <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                                                {card?.title}
                                            </h2>
                                            <div className="flex items-center gap-4 font-light">
                                                <div onClick={() => saveAddsFunction(card?._id, card?.isSaved)} className={`flex items-center gap-0.5 cursor-pointer  ${card?.isSaved ? "bg-Primary text-white" : "border-[#5A5C5F]"} hover:border-Primary rounded-lg p-2 transform transition-all duration-300 ease-in-out`}>
                                                    <Bookmark size={20} />
                                                    <p className="">{card?.isSaved ? "Remove" : "Save"}</p>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Camera size={20} />
                                                    <p>{card?.imageUrls?.length}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                                            {card?.category?.name}
                                        </p>
                                        <p className="text-[#5A5C5F] font-light">Price: {card?.price}</p>
                                        <p className="text-[#5A5C5F] font-light">Brand: {card?.brand}</p>
                                        <p className="text-[#5A5C5F] font-light">Make: {card?.make}</p>
                                        <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                                            <SellerContactPopup vehicleData={card} />
                                            <Link to={`/ads-view-details/${card?._id}`}>

                                                <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer">
                                                    View Details
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {/* pagination code  */}
                            <Pagination
                                pagination={searchResult?.pagination}
                                onPageChange={handlePageChange}
                            />
                        </>
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-gray-500 text-2xl font-medium">No vehicles found matching your filters.</p>
                        </div>
                    )}

                </div>

            </CommonPageWrapper >
        </div >
    );
};

export default SearchResultPage;