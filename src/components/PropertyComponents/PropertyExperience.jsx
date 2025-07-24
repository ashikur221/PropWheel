/* eslint-disable no-unused-vars */
import { slideInBottom, slideInLeft } from "@/animation/animate";
import { motion } from "framer-motion";
import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";
import CountUp from "react-countup";
import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";

const reviewData = [
  {
    name: "Ali Tufan",
    role: "Product Manager",
    image: imageProvider.review,
    title: "Awesome Design",
    quote:
      "Amazing design, easy to customize and a design quality superlative account on its cloud platform for the optimized performance.",
    rating: 4,
  },
  {
    name: "Emily Stone",
    role: "UX Designer",
    image: imageProvider.review,
    title: "Beautiful UX",
    quote:
      "One of the cleanest UIs I’ve used. Easy to use and highly efficient across devices.",
    rating: 5,
  },
  {
    name: "Marcus Bell",
    role: "Marketing Director",
    image: imageProvider.review,
    title: "Highly Recommend",
    quote:
      "The UI is not just pretty—it converts. We've seen a 30% uptick in engagement since switching.",
    rating: 5,
  },
  {
    name: "Sara Kim",
    role: "Startup Founder",
    image: imageProvider.review,
    title: "Game Changer",
    quote:
      "As a non-technical founder, this platform made it simple for me to launch without any stress.",
    rating: 4,
  },
  {
    name: "David Nwosu",
    role: "Frontend Developer",
    image: imageProvider.review,
    title: "Developer Friendly",
    quote:
      "Clean code, reusable components, and thoughtful structure. Loved working with this system.",
    rating: 5,
  },
  {
    name: "Anika Sharma",
    role: "Brand Strategist",
    image: imageProvider.review,
    title: "Visually Impressive",
    quote:
      "A brand is all about feeling—and this design nailed that emotional connection with users.",
    rating: 4,
  },
  {
    name: "Carlos Méndez",
    role: "Tech Lead",
    image: imageProvider.review,
    title: "Robust Architecture",
    quote:
      "Performance, scalability, and clean UI bundled together. It's exactly what we needed.",
    rating: 5,
  },
];

const PropertyExperience = () => {
  return (
    <div className="px-16 lg:px-[200px] section-padding-y flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-16 bg-[#F7F7F7]">
      <div className="w-full lg:w-1/2">
        <motion.h2
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-3xl font-bold mb-4"
        >
          More than 10 Years of Experience
        </motion.h2>
        <motion.p
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-[#181A20] my-2"
        >
          Lorem ipsum dolor sit amet, consectetur.
        </motion.p>

        <motion.div
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex justify-between items-center pt-12"
        >
          <div>
            <p className="font-bold text-3xl mb-2">
              <CountUp end={85} duration={2} />%
            </p>
            <p className="text-[#181A20]">Completed Property</p>
          </div>
          <div>
            <p className="font-bold text-3xl mb-2">
              <CountUp end={75} duration={2} />%
            </p>
            <p className="text-[#181A20]">Satisfied Customers</p>
          </div>
          <div>
            <p className="font-bold text-3xl mb-2">
              <CountUp end={98} duration={2} />%
            </p>
            <p className="text-[#181A20]">Home ownership</p>
          </div>
        </motion.div>
      </div>
      <div className="w-full lg:w-1/2 px-24">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          slidesPerView={1}
          spaceBetween={20}
          loop
          grabCursor
          className="custom-swiper-pagination"
        >
          {reviewData.map((review, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white p-8 rounded-lg mb-8">
                <h2 className="font-semibold mb-2">{review.title}</h2>
                <h2>{review.quote}</h2>
                <div className="flex items-center gap-2 mt-2">
                  {[...Array(5)].map((_, index) =>
                    index < review.rating ? (
                      <FaStar
                        key={index}
                        size={24}
                        className="text-orange-400"
                      />
                    ) : (
                      <CiStar key={index} size={28} />
                    )
                  )}
                </div>
                <hr className="my-4" />
                <div className="flex items-center gap-6">
                  <img
                    className="rounded-full"
                    src={review.image}
                    alt={review.name}
                  />
                  <div>
                    <h2 className="font-bold text-lg mb-1">{review.name}</h2>
                    <p className="text-[#717171]">{review.role}</p>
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

export default PropertyExperience;
