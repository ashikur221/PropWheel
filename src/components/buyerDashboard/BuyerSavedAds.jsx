import { SlideUp } from "@/animation/animate";
import { useAuth } from "@/hooks/useAuth";
import React from "react";
import { motion } from "framer-motion";
import { Bookmark, Edit, Eye, Mail } from "lucide-react";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import { useSaveAds } from "@/hooks/useBuyerHooks";
import SkeletonCard from "../contactComponents/SkeletonCard";
import { Skeleton } from "../ui/skeleton";
import toast from "react-hot-toast";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const SavedAdsCard = ({ data, refetch }) => {
  const axiosSecure = useAxiosSecure();
  // console.log(data)
 


  return (
    <div className="bg-white border rounded-lg mb-6 overflow-hidden relative">
      <img
        className="w-full hover:scale-105 transform transition-all duration-300 ease-in-out"
        src={data?.imageUrls[0]}
        alt="image"
      />

      <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
          <h2 className="text-[#191919] text-base font-medium text-center sm:text-left">
            {data?.title}
          </h2>
          <div className="flex items-center gap-4 font-light">
            <p className="font-bold">${data?.price}</p>
          </div>
        </div>
        <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
          {data?.bodyType}
        </p>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-5 my-4">
          <div className="flex gap-5">
            <Link to={"/buyer-dashboard/contact-seller"}>
              <button className="bg-[#015289] text-sm font-semibold text-white px-2 py-[10px] rounded-lg cursor-pointer">
                Contact Seller
              </button>
            </Link>
            <Link to={`/ads-view-details/${data?._id}`}>
              <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                View Details
              </button>
            </Link>
          </div>
          {/* <div  className="flex items-center gap-1">
            <CustomBookMarkIcon />
            {data?.isSaved ? "Remove" : "Save"}
          </div> */}
        </div>
      </div>
    </div>
  );
};

const BuyerSavedAds = () => {
  const { data: savedAds, isLoading, refetch } = useSaveAds();
  // console.log("saved ads", savedAds);
  return (
    <div>
      <div className="w-full  bg-[#FFFFFF] p-5 rounded-lg">
        {/* header section  */}
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center">
          <h2 className="text-[20px] font-medium text-Dark my-2">
            Your Saved Ads
          </h2>
          <Link to={"/buyer-dashboard/save-ads"}>
            <button className="bg-[#015289] w-fit text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
              View all Saved ads
            </button>
          </Link>
        </div>

        {/* card section  */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {
            isLoading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                {
                  savedAds?.data?.slice(0, 3)?.map((cardData, index) => (
                    <SavedAdsCard refetch={refetch} key={index} data={cardData?.vehicle} />
                  ))
                }
              </>
            )
          }

        </div>
      </div>
    </div>
  );
};

export default BuyerSavedAds;
