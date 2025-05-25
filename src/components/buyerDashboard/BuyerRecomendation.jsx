import { imageProvider } from "@/imageProvider/ImageProvider";
import { Bookmark } from "lucide-react";
import React from "react";

const RecommendationCard = () => {
  return (
    <div className="border rounded-xl flex flex-col md:flex-row justify-between gap-5 p-5">
      <img
        src={imageProvider.recommendation}
        className="w-full md:h-auto md:w-24 h-24 object-contain"
        alt=""
      />
      <div className="space-y-5">
        <div className="flex justify-between gap-5 ">
          <p className="">2017 FTE 16 Pallet, Tri Zone, Tail gate</p>
          <p className="">$99,000*</p>
        </div>

        <div className="flex justify-between items-center text-Grey gap-5">
          <button className="bg-[#015289] text-sm text-white px-4 py-2 cursor-pointer rounded-lg">
            View Details
          </button>

          <p className="flex">
            <Bookmark />
            Save
          </p>
        </div>
      </div>
    </div>
  );
};

const BuyerRecomendation = () => {
  return (
    <div className="bg-white  p-5 rounded-[12px]">
      <div className="flex flex-col lg:flex-row justify-between items-center">
        <h2 className="text-[20px] font-medium text-Dark my-2">
          Recommended for You
        </h2>
        <button className="bg-[#015289] text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
          View all Saved ads
        </button>
      </div>

      <div className="grid grid-cols-1 xlg:grid-cols-2 gap-5 mt-8">
        {Array(6)
          .fill(null)
          .map((_, index) => (
            <RecommendationCard key={index} />
          ))}
      </div>
    </div>
  );
};

export default BuyerRecomendation;
