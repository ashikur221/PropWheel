import React from "react";
import image from "../../assets/images/sellerimage.png";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";

const CreateAddBanner = () => {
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
          className="text-[#FFFFFF] text-[32px] md:text-[48px] font-bold mb-6"
        >
          List Your <span className="text-[#87D201]">Trailer</span> for Sale
        </motion.h2>
        <motion.p
          variants={SlideLeft(0.2)}
          initial="initial"
          animate="animate"
          className="text-[16px] w-[94%] mx-auto text-[#FFFFFF] font-extralight mb-2"
        >
          It only takes a few minutes to get your trailer in front of serious
          buyers. Start by filling in the details below.
        </motion.p>
      </div>
    </div>
  );
};

export default CreateAddBanner;
