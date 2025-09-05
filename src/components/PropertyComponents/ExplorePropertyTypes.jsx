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
import "swiper/css/pagination";
import { usePropertyTypes } from "@/hooks/propertyHooks/PropertyHooks";
import { Link } from "react-router-dom";

const propertyData = [
  { title: "Houses", count: 7, image: imageProvider.apart },
  { title: "Apartments", count: 3, image: imageProvider.apart1 },
  { title: "Office", count: 4, image: imageProvider.apart2 },
  { title: "Villa", count: 3, image: imageProvider.apart3 },
  { title: "Townhome", count: 2, image: imageProvider.apart4 },
  { title: "Houses", count: 7, image: imageProvider.property2 },
  { title: "Apartments", count: 3, image: imageProvider.property3 },
  { title: "Office", count: 4, image: imageProvider.property4 },
];

const ExplorePropertyTypes = () => {

  const { data } = usePropertyTypes();
  // console.log(data);

  return (
    <div className="section-padding-x section-padding-y">
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48">
          Explore <span className="!text-Primary">Apartment</span> Types
        </Title>
      </motion.div>
      <div className="flex justify-end items-center my-4">
        {/* <p className="text-gray-500">Lorem ipsum dolor sit amet,</p> */}
        {/* <div className="flex items-center gap-1 cursor-pointer">
          <Link to="/property-layout/all-properties">See All Properties</Link>
          <MoveUpRight size={18} />
        </div> */}
      </div>
      <div className="mt-6">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          loop
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          grabCursor={true}
          className="custom-swiper-pagination my-6"
        >
          {data?.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="border rounded-xl overflow-hidden mb-12">
                <img
                  className="w-full hover:scale-105 transform transition duration-500 ease-in-out"
                  src={item?.imageUrl}
                  alt={item?.title}
                />
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-1">{item?.title}</h2>
                  <p>{item?.propertyCount} Properties</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ExplorePropertyTypes;
