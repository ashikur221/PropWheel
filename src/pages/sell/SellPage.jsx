import React from "react";
import image from "../../assets/images/sellerimage.png";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import { Link, ScrollRestoration } from "react-router-dom";

const SellPage = () => {
  return (
    <div

      className="min-h-screen flex justify-center items-center px-4 py-8 mb-8"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      <ScrollRestoration />
      <div className="flex flex-col md:flex-row items-center gap-6">
        <motion.div
          variants={SlideRight(0.2)}
          initial="initial"
          animate="animate"
          className="w-full max-w-[395px] h-auto md:h-[298px] bg-white p-4 flex justify-center items-center rounded-lg"
        >
          <div className="text-center">
            <h2 className="text-[#191919] text-[24px] font-medium mb-4">
              Create An Ad
            </h2>
            <p className="text-[#5A5C5F] text-[16px] mb-2">
              Lorem ipsum dolor sit amet consectetur. Et fermentum sagittis
              viverra mi egestas at feugiat.
            </p>
            <Link to={"/create-ads"}>
              <button className="px-4 py-2 bg-Primary rounded-lg text-white mt-6 cursor-pointer hover:scale-95 transform transition-all duration-300 ease-in-out">
                Get Started
              </button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          variants={SlideLeft(0.2)}
          initial="initial"
          animate="animate"
          className="w-full max-w-[395px] h-auto md:h-[298px] bg-white p-4 flex justify-center items-center rounded-lg"
        >
          <div className="text-center">
            <h2 className="text-[#191919] text-[24px] font-medium mb-4">
              Manage Your Ad
            </h2>
            <p className="text-[#5A5C5F] text-[16px] mb-2">
              Lorem ipsum dolor sit amet consectetur. Et fermentum sagittis
              viverra mi egestas at feugiat.
            </p>
            <Link to={'/manage-ads'}>
              <button className="px-4 py-2 bg-Primary rounded-lg text-white mt-6 cursor-pointer hover:scale-95 transform transition-all duration-300 ease-in-out">
                Manage Ad
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SellPage;
