import React, { use } from "react";
import Title from "../common/Title";
import { Bookmark, Camera } from "lucide-react";
import buycard from "../../assets/images/buycard.png";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const CategoryFeature = () => {


  const axiosSecure = useAxiosSecure();

  const { data: featuredAds, refetch } = useQuery({
    queryKey: ["featuredAds"],
    queryFn: async () => {
      const res = await axiosSecure.get('/vehicle/featured');
      return res?.data?.data;
    }
  })

  const dummyImage = "https://placehold.co/600x400";


  return (
    <div>
      <Title
        level="title48"
        className="text-center text-[#191919] text-[32px] md:text-[48px]"
      >
        Featured Ads
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {featuredAds?.map((card, index) => (
          <div
            key={index}
            className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden"
          >
            <img
              className="w-full  hover:scale-105 h-[350px] object-cover transform transition-all duration-300 ease-in-out"
              src={card?.imageUrls[0] || dummyImage}
              alt="image"
            />
            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                  {card?.title}
                </h2>
                <div className="flex items-center gap-4 font-light">
                  {/* <div onClick={() => saveAddsFunction(card?._id, card?.isSaved)} className={`flex items-center gap-0.5 cursor-pointer  ${card?.isSaved ? "bg-Primary text-white" : "border-[#5A5C5F]"} hover:border-Primary rounded-lg p-2 transform transition-all duration-300 ease-in-out`}>
                    <Bookmark size={20} />
                    <p className="">{card?.isSaved ? "Remove" : "Save"}</p>
                  </div> */}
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
                <button className="py-[10px] px-[16px] bg-Primary rounded-lg text-[#FFF] text-[14px] font-medium cursor-pointer">
                  Contact Seller
                </button>
                <Link to={`/ads-view-details/${card?._id}`}>

                  <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryFeature;
