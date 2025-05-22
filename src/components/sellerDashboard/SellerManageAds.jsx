import { AuthContext } from "@/context";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Edit, Eye, Mail } from "lucide-react";
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { SlideLeft, SlideUp } from "@/animation/animate";
const messages = [
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "03 Min Ago",
    image: imageProvider.man,
  },
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "10 Min Ago",
    image: imageProvider.man,
  },
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "15 Min Ago",
    image: imageProvider.man,
  },
];

const SellerManageAds = () => {
  const { reusableCards } = useContext(AuthContext);
  return (
    <div className="flex gap-5">
      <motion.div
        variants={SlideUp(0.2)}
        initial="initial"
        whileInView="animate"
        className="w-full md:w-2/3 bg-[#FFFFFF] p-5 rounded-lg"
      >
        <h2 className="text-[20px] font-medium text-Dark my-2">
          Manage My Ads
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {Array(6)
            .fill(null)
            .map((_, index) => (
              <div
                key={index}
                className="bg-[#F4F2F2] rounded-lg mb-6 hover:scale-95 transform transition-all duration-300 ease-in-out relative"
              >
                <img
                  className="w-full "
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
                    <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </motion.div>

      <motion.div
        variants={SlideLeft(0.2)}
        initial="initial"
        whileInView="animate"
        className="w-full flex-1 h-[578px]  bg-[#FFFFFF] p-8 rounded-lg"
      >
        <h3 className="text-[20px] font-medium text-Dark">
          Recent Buyer Messages
        </h3>

        {messages.map((msg, index) => (
          <div
            key={index}
            className="flex justify-between gap-3 mt-4 mb-2 border border-[#F0F0F0] p-5 rounded-lg"
          >
            <img className="w-[54px] h-[54px]" src={msg.image} alt={msg.name} />
            <div>
              <h4 className="text-[16px] font-medium text-Dark mb-2">
                {msg.name}
              </h4>
              <p className="my-2 text-[#5A5C5F] text-[15px] font-light">
                {msg.message}
              </p>
              <p className="text-sm font-extralight text-[#5A5C5F]">
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default SellerManageAds;
