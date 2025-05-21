import React from "react";
import image from "../../assets/images/sellerimage.png";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";

const BuyBanner = () => {
  return (
    <div
      className="h-[250px] md:min-h-screen flex justify-center items-center px-4 py-8 mb-22"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className=" text-center ">
        <motion.h2
          variants={SlideRight(0.2)}
          initial="initial"
          animate="animate"
          className="text-[#FFFFFF] text-[32px] md:text-[48px] font-bold mb-5"
        >
          All Tucks for Sell
        </motion.h2>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          animate="animate"
          className="text-[16px]  text-[#FFFFFF] font-extralight"
        >
          From heavy-duty haulers to light utility trailers — find it all here.
        </motion.p>
      </div>
    </div>
  );
};

export default BuyBanner;
