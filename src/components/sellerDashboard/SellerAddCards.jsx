import { AuthContext } from "@/context";
import { ArrowLeft, ArrowRight, Edit, Eye, Mail } from "lucide-react";
import React, { useContext } from "react";
import { Link } from "react-router-dom";

const SellerAddCards = () => {
  const { reusableCards } = useContext(AuthContext);
  return (
    <div className="p-6">
      <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">My Ads</h1>
      <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {Array(6)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden relative"
            >
              <img
                className="w-full hover:scale-105 transform transition-all duration-300 ease-in-out"
                src={reusableCards.image}
                alt="image"
              />
              <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-Secondary py-2 px-4 ">
                Active ad
              </p>
              <p className="bg-white absolute top-2 right-2 rounded-xl p-2">
                <Edit />
              </p>
              <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                  <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                    {reusableCards.title}
                  </h2>
                  <div className="flex items-center gap-4 font-light">
                    <div className="flex items-center gap-0.5">
                      <Eye size={20} />
                      <p>{reusableCards?.views}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail size={20} />
                      <p>{reusableCards?.mail}</p>
                    </div>
                  </div>
                </div>
                <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                  {reusableCards.type}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                  <Link to={"/seller-dashboard/card-details"}>
                    <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] border border-Primary rounded-lg [#191919] font-medium">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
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
    </div>
  );
};

export default SellerAddCards;
