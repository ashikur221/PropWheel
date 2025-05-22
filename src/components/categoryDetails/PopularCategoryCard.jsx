import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";

const PopularCategoryCard = ({ data }) => {
  const { name, cars } = data;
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
        Browse Popular <span className="text-Primary">{name}</span> Types
      </Title>
      <p className="text-[#5A5C5F] py-6 w-full lg:w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {cars.map((item, index) => (
          <div
            key={index}
            className="relative w-full overflow-hidden rounded-lg"
          >
            {/* Image */}
            <img
              className="w-full h-auto object-cover hover:scale-105 transform transition-all duration-300 ease-in-out"
              src={item.image}
              alt="image"
            />

            {/* Bottom shadow overlay */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#015289] to-transparent opacity-80"></div>

            {/* Text and Button inside image at bottom */}
            <div className="absolute bottom-0 left-0 w-full flex justify-between items-center px-4 py-3">
              <h2 className="text-white font-medium text-[18px]">
                {item.name}
              </h2>
              <button className="py-[10px] px-[16px] bg-white rounded-lg text-Dark hover:scale-95 transform transition-all duration-300 ease-in-out">
                View Listing
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default PopularCategoryCard;
