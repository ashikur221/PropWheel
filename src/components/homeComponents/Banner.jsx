import React from "react";
import video from "@/assets/videos/bannerVideo.mp4";
import Title from "../common/Title";
import { FaSearch } from "react-icons/fa";
import Button from "../common/Button";
import { motion } from "framer-motion";
const Banner = () => {
  const MotionTitle = motion(Title);
  return (
    <section className="relative w-full section-padding-x h-screen overflow-hidden">
      {/* Video Background */}

      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={video} type="video/mp4" />
      </video>

      {/* Optional Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      {/* Overlay Content */}
      <div className="relative z-20 flex flex-col justify-center h-full  text-white px-4">
        <div className="max-w-[1315px] w-full">
          <MotionTitle
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.5,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 1 },
              ease: "easeOut",
            }}
            animate={{ opacity: 1 }}
            className="leading-custom"
            level="title64"
            viewport={{ once: true }}
          >
            A smarter way to buy and sell - Cars, Boats, Bikes, Trailers,
            Trucks, Machinery, Property and more.
          </MotionTitle>

          <MotionTitle
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            // viewport={{ once: true }}
            transition={{
              delay: 0.3,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 0.6 },
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="leading-custom mt-6 max-w-[970px] w-full"
            level="title24"
          >
            Neatly Organised Made To Move. Browse by category, discover featured
            deals, or promote your listings today.
          </MotionTitle>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.4,
              y: { type: "spring", stiffness: 60 },
              opacity: { duration: 0.2 },
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            animate={{ opacity: 1 }}
            className="w-full mt-8"
          >
            <div className="bg-white rounded-12 shadow-sm p-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <input
                type="text"
                placeholder="Search by Category"
                className="flex-1 px-4 py-2 rounded-[8px] border border-gray-300 text-black"
              />
              <input
                type="text"
                placeholder="Search by Subcategory"
                className="flex-1 px-4 py-2 rounded-[8px] border border-gray-300 text-black"
              />
              <input
                type="text"
                placeholder="Make"
                className="flex-1 px-4 py-2 rounded-[8px] border border-gray-300 text-black"
              />
              <input
                type="text"
                placeholder="Keyword"
                className="flex-1 px-4 py-2 rounded-[8px] border border-gray-300 text-black"
              />
              <Button className="bg-Primary text-white flex items-center gap-2 px-6 py-2.5 rounded-[8px] hover:bg-primary-dark transition-all whitespace-nowrap">
                <FaSearch size={14} />
                Search
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
