import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { imageProvider } from "@/imageProvider/ImageProvider";

const CategoryWorks = () => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.3,
        y: { type: "spring", stiffness: 60 },
        opacity: { duration: 0.3, ease: "easeOut" },
      }}
      viewport={{ once: true }}
    >
      <Title
        level="title48"
        className="text-center text-[#191919] text-[32px] md:text-[48px] "
      >
        How it works
      </Title>
      <p className="text-[#5A5C5F] py-6 w-full lg:w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
        <div className="w-[365px] h-[290px] p-4 rounded-lg shadow-md relative">
          <div className="absolute top-1/2 right-16 -translate-y-1/2">
            <img src={imageProvider.one} alt="icon" />
          </div>
          <img
            className="bg-[#F8F9FD] rounded-xl p-2 my-3"
            src={imageProvider.colorlight}
            alt="icon"
          />
          <h2 className="text-Secondary mt-8 mb-2 font-medium text-[20px]">
            Create an Account
          </h2>
          <p className="text-[15px] font-light pt-2  my-2 text-[#6B6B6B]">
            Lorem ipsum dolor sit amet consectetur. Fermentum purus pharetra
            neque interdum quam felis vivamus luctus. Vel porta malesuada
            fringilla in aliquet.
          </p>
        </div>
        <div className="w-[365px] h-[290px] p-4 relative">
          <div className="absolute top-1/2 right-16 -translate-y-1/2">
            <img src={imageProvider.two} alt="icon" />
          </div>
          <img
            className="bg-[#F8F9FD] rounded-xl p-2 my-3"
            src={imageProvider.light}
            alt="icon"
          />
          <h2 className="text-Dark mt-8 mb-2 font-medium text-[20px]">
            List or Browse Trailers
          </h2>
          <p className="text-[15px] font-light pt-2  my-2 text-[#6B6B6B]">
            Lorem ipsum dolor sit amet consectetur. Fermentum purus pharetra
            neque interdum quam felis vivamus luctus. Vel porta malesuada
            fringilla in aliquet.
          </p>
        </div>
        <div className="w-[365px] h-[290px] p-4  relative">
          <div className="absolute top-1/2 right-16 -translate-y-1/2">
            <img src={imageProvider.three} alt="icon" />
          </div>
          <img
            className="bg-[#F8F9FD] rounded-xl p-2 my-3"
            src={imageProvider.light}
            alt="icon"
          />
          <h2 className="text-Dark mt-8 mb-2 font-medium text-[20px]">
            Connect Directly
          </h2>
          <p className="text-[15px] font-light pt-2  my-2 text-[#6B6B6B]">
            Lorem ipsum dolor sit amet consectetur. Fermentum purus pharetra
            neque interdum quam felis vivamus luctus. Vel porta malesuada
            fringilla in aliquet.
          </p>
        </div>
        <div className="w-[365px] h-[290px] p-4  relative">
          <div className="absolute top-1/2 right-16 -translate-y-1/2">
            <img src={imageProvider.four} alt="icon" />
          </div>
          <img
            className="bg-[#F8F9FD] rounded-xl p-2 my-3"
            src={imageProvider.light}
            alt="icon"
          />
          <h2 className="text-Dark mt-8 mb-2 font-medium text-[20px]">
            Close the Deal
          </h2>
          <p className="text-[15px] font-light pt-2  my-2 text-[#6B6B6B]">
            Lorem ipsum dolor sit amet consectetur. Fermentum purus pharetra
            neque interdum quam felis vivamus luctus. Vel porta malesuada
            fringilla in aliquet.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryWorks;
