import React from "react";
import image from "../../assets/images/truck.png";
import { motion } from "framer-motion";
import { SlideLeft } from "@/animation/animate";

const CreateAddContact = () => {
  return (
    <div
      className="w-full max-w-[1520px] mx-auto min-h-[508px] flex justify-center items-center px-4 py-8 my-16 rounded-lg"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="text-center px-4">
        <motion.h2
          variants={SlideLeft(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="text-[#FFFFFF] text-[32px] sm:text-[40px] md:text-[48px] font-bold mb-6"
        >
          Buy or sell in a Snap.
        </motion.h2>
        <button className="py-[10px] px-[16px] bg-Secondary text-[#FFF] rounded-lg">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default CreateAddContact;
