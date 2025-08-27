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

const propertyData = [
  {
    title: "House on the Hollywood",
    subtitle: "374 Johnson Ave",
    count: 7,
    image: imageProvider.property2,
    status: "For Sale",
    price: "$4,600",
    beds: 6,
    baths: 2,
    sqft: 3,
  },
  {
    title: "Modern Apartment",
    subtitle: "22 Rock St, NY",
    count: 3,
    image: imageProvider.property3,
    status: "For Rent",
    price: "$2,800",
    beds: 3,
    baths: 1,
    sqft: 2,
  },
  {
    title: "Open Office Space",
    subtitle: "98 Main Rd, TX",
    count: 4,
    image: imageProvider.property4,
    status: "For Lease",
    price: "$6,200",
    beds: 0,
    baths: 1,
    sqft: 5,
  },
  {
    title: "Luxury Villa",
    subtitle: "Palm Beach, FL",
    count: 3,
    image: imageProvider.apart3,
    status: "For Sale",
    price: "$10,000",
    beds: 8,
    baths: 4,
    sqft: 10,
  },
  {
    title: "Townhome Retreat",
    subtitle: "123 Lake View",
    count: 2,
    image: imageProvider.apart4,
    status: "For Rent",
    price: "$3,200",
    beds: 4,
    baths: 2,
    sqft: 4,
  },
  {
    title: "Classic Family Home",
    subtitle: "45 Sunset Blvd",
    count: 7,
    image: imageProvider.apart,
    status: "For Sale",
    price: "$5,400",
    beds: 5,
    baths: 3,
    sqft: 6,
  },
  {
    title: "Downtown Studio",
    subtitle: "Central Ave, LA",
    count: 3,
    image: imageProvider.property3,
    status: "For Rent",
    price: "$1,900",
    beds: 1,
    baths: 1,
    sqft: 1,
  },
  {
    title: "Corporate Office",
    subtitle: "Business Bay",
    count: 4,
    image: imageProvider.apart1,
    status: "For Lease",
    price: "$8,000",
    beds: 0,
    baths: 2,
    sqft: 12,
  },
];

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
                        className="w-full hover:scale-105 transform transition duration-500 ease-in-out"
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
