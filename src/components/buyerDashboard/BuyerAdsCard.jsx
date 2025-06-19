import { SlideUp } from "@/animation/animate";
import { AuthContext } from "@/context";
import { ArrowLeft, ArrowRight, Edit, Eye, Mail } from "lucide-react";
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const SingleCard = ({ data, removeAddsFunction }) => {



  return (
    <div className="bg-[#F4F2F2] rounded-lg mb-6 relative overflow-hidden">
      <img
        className="w-full hover:scale-105 transform transition-all duration-300 ease-in-out "
        src={data?.imageUrls[0]}
        alt="image"
      />

      <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
          <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
            {data?.title}
          </h2>
          <div className="flex items-center gap-4 font-light">
            <p className="font-bold">${data?.price}</p>
          </div>
        </div>
        <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
          {data?.bodyType}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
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
          <div onClick={() => removeAddsFunction(data?._id)} className="flex border py-2 px-2 rounded-lg border-Primary items-center gap-1 cursor-pointer">
            <CustomBookMarkIcon />
            Remove
          </div>
        </div>
      </div>
    </div>
  );
};

const BuyerAdsCard = ({ SavedAds, removeAddsFunction }) => {
  const { reusableCards } = useAuth();
  console.log('BuyerAds Card', SavedAds);
  return (
    <motion.div
      variants={SlideUp(0.2)}
      initial="initial"
      whileInView="animate"
      className="p-6"
    >
      <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">My Ads</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {SavedAds?.data?.map((item, index) => (
          <SingleCard key={index} data={item?.vehicle} removeAddsFunction={removeAddsFunction} />
        ))}
      </div>
      <div className="flex justify-center items-center gap-5 my-6">
        <div className="bg-Primary p-3.5 rounded-xl cursor-pointer">
          <ArrowLeft className="text-[#FFF]" />
        </div>
        <div className="border border-Primary p-3 rounded-xl cursor-pointer">
          <ArrowRight className="text-Primary" />
        </div>
      </div>
    </motion.div>
  );
};

export default BuyerAdsCard;
