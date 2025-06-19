import BuyerAdsCard from '@/components/buyerDashboard/BuyerAdsCard';
import React, { useState } from "react";
import { Link, ScrollRestoration } from "react-router-dom";
import { motion } from "framer-motion";
import { SlideRight } from "@/animation/animate";
import { useSaveAds } from '@/hooks/useBuyerHooks';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

const SavedAds = () => {
    const [isAds, setIsAds] = useState(false);
    const { data: savedAds, refetch } = useSaveAds();
    const axiosSecure = useAxiosSecure();
    // console.log('saved ads', savedAds);
    const removeAddsFunction = async (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await axiosSecure.delete(`/save/${id}`);
                    if (res) {
                        // toast.success(res?.data?.message, { id: toastId });
                        Swal.fire({
                            title: "Removed!",
                            text: res?.data?.message,
                            icon: "success"
                        });
                        refetch();
                    }
                } catch (error) {
                    // console.log(error)
                    Swal.fire({
                        title: "Removed!",
                        text: error?.response?.data?.message,
                        icon: "success"
                    });
                }
            }
        });

    }

    return (
        <div>
            <ScrollRestoration />
            {savedAds?.data?.length === 0 ? (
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
                        <Link to={'/buyer-dashboard/browse-listing'}>
                            <button
                                className="bg-Primary text-[#FFF] px-[16px] py-[10px] rounded-lg button-hover">
                                Browse Listing
                            </button>
                        </Link>
                    </div>
                </div>
            ) : (
                <BuyerAdsCard SavedAds={savedAds} removeAddsFunction={removeAddsFunction} />
            )}
        </div>
    );
};

export default SavedAds;