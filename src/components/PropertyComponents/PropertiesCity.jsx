/* eslint-disable no-unused-vars */
import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { slideInLeft } from "@/animation/animate";
import { MoveUpRight } from "lucide-react";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const propertyData = [
  { image: imageProvider.city, title: "Los Angeles", count: 2 },
  { image: imageProvider.city1, title: "New York", count: 5 },
  { image: imageProvider.city2, title: "Chicago", count: 3 },
  { image: imageProvider.city3, title: "Miami", count: 4 },
  { image: imageProvider.city, title: "Los Angeles", count: 2 },
  { image: imageProvider.city1, title: "New York", count: 5 },
  { image: imageProvider.city2, title: "Chicago", count: 3 },
  { image: imageProvider.city3, title: "Miami", count: 4 },
];

const PropertiesCity = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48">Properties by Cities</Title>
      </motion.div>
      <div className="flex justify-between items-center my-4">
        <p className="text-gray-500">Lorem ipsum dolor sit amet,</p>
        <div className="flex items-center gap-1 cursor-pointer">
          <p>All Cities</p>
          <MoveUpRight size={18} />
        </div>
      </div>
      <div className="mt-6">
        <Swiper
          spaceBetween={16}
          loop
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          grabCursor={true}
          className="my-6"
        >
          {propertyData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative group rounded-xl overflow-hidden border">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title ?? `City ${index}`}
                  className="w-full h-full object-cover group-hover:scale-105 transform transition duration-500 ease-in-out"
                />

                {/* Overlay */}
                <div className="absolute top-0 left-0 h-full w-0 group-hover:w-[70%] bg-black/40 text-white transition-all duration-500 ease-in-out flex">
                  {/* Text container */}
                  <div className="opacity-0 translate-x-[-20px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-in-out px-8 py-16">
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-200 mt-1">
                      {item.count} Properties
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PropertiesCity;
