/* eslint-disable no-unused-vars */
import React from "react";
// import image from "../../assets/images/sellerimage.png";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";

const BuyBanner = ({ data }) => {
  // console.log('Banner data', data);
  return (
    <div
      className="h-[450px] md:min-h-screen flex justify-center items-center px-4 py-8 md:mb-22"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${data?.image})`,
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
          {data?.title}
        </motion.h2>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          animate="animate"
          className="text-[16px]  text-[#FFFFFF] font-extralight"
        >
          {data?.subTitle}
        </motion.p>
      </div>
    </div>
  );
};

export default BuyBanner;
