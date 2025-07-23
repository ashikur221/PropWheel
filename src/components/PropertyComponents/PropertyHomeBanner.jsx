/* eslint-disable no-unused-vars */
import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { slideInBottom } from "@/animation/animate";

const PropertyHomeBanner = () => {
  return (
    <section className="relative w-full section-padding-x h-[350px] md:h-screen overflow-hidden">
      <img
        src={imageProvider.property1}
        alt="Banner"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      {/* Text Content */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center gap-4 text-white">
        <motion.h1
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-xl md:text-2xl font-semibold"
        >
          THE BEST WAY TO
        </motion.h1>
        <motion.div
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title64" className="text-white my-2">
            Find Your Dream Home
          </Title>
        </motion.div>
        <motion.h2
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-lg md:text-xl font-medium"
        >
          We’ve more than 745,000 apartments, place & plot.
        </motion.h2>
      </div>
    </section>
  );
};

export default PropertyHomeBanner;
