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
import { Bath, Bed, SQT } from "@/lib/CustomIconPackages";
import { useFeaturedProperties } from "@/hooks/propertyHooks/PropertyHooks";
import { Link } from "react-router-dom";



const PropertyFeatureListing = () => {

  const { data } = useFeaturedProperties();

  return (
    <div className="bg-[#F7F7F7]">
      <div className="section-padding-x section-padding-y">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <Title level="title48">
            Discover Our{" "}
            <span className="!text-Primary">Featured Listings</span>
          </Title>
        </motion.div>
        <div className="flex justify-end items-center my-4">
          {/* <p className="text-gray-500">
            Aliquam lacinia diam quis lacus euismod
          </p> */}

          {/* <Link to={"/property-layout/all-properties"}>
            <div className="flex items-center gap-1 cursor-pointer">
              <p>See All Properties</p>
              <MoveUpRight size={18} />
            </div>
          </Link> */}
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
            className="my-4 custom-swiper-pagination"
          >
            {data?.map((item, index) => (

              <SwiperSlide key={index} >
                <Link key={index} to={`/ads-property-details/${item?._id}`}>
                  <div className="border rounded-xl mb-12">
                    <div className="overflow-hidden relative rounded-t-xl">
                      <img
                        className="w-full hover:scale-105 h-52 object-cover transform transition duration-500 ease-in-out"
                        src={item?.image_urls?.[0]}
                        alt={item?.headline}
                      />
                      {item.status && (
                        <button className="absolute top-4 left-4 bg-[#EB6753] text-white px-2.5 py-1.5 rounded-lg">
                          {item?.listing_type}
                        </button>
                      )}
                      {item?.price && (
                        <button className="absolute bottom-4 left-4 bg-[#FFF] text-Primary px-2.5 py-1.5 rounded-lg">
                          ${item?.price}
                        </button>
                      )}
                    </div>

                    <div className="p-4">
                      <h2 className="text-lg font-semibold mb-1">{item?.headline}</h2>
                      <p>{item?.street}</p>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Bed />
                          <p>{item?.bedrooms ?? 0} Beds</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Bath />
                          <p>{item?.bathrooms ?? 0} Baths</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <SQT />
                          <p>{item?.land_area ?? 0} {item?.land_unit}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>

            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default PropertyFeatureListing;
