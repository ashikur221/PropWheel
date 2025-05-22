import React from "react";
import Title from "../common/Title";
// import car1 from "@/assets/images/car1.png";

import { motion } from "framer-motion";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Link } from "react-router-dom";

const exploreCategories = [
  {
    name: "Cars",
    image: imageProvider.car1,
    cars: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Trailers",
    image: imageProvider.car2,
    trailers: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Buses",
    image: imageProvider.car3,
    buses: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Prime Movers",
    image: imageProvider.car4,
    primes: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Boats",
    image: imageProvider.car5,
    boats: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Bikes",
    image: imageProvider.car6,
    bikes: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Tippers",
    image: imageProvider.car7,
    trippers: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
  {
    name: "Trucks",
    image: imageProvider.car8,
    trucks: [
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
      { name: "Dry Van Trailers", image: imageProvider.trailer },
      { name: "Flatbed Trailers", image: imageProvider.trailer1 },
      {
        name: "Refrigerated Trailers (Reefers)",
        image: imageProvider.trailer2,
      },
      { name: "Flatbed Trailers", image: imageProvider.trailer3 },
    ],
  },
];
const ExploreCategories = () => {
  const MotionTitle = motion(Title);
  return (
    <div className="">
      <MotionTitle
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{
          delay: 0.4,
          y: { type: "spring", stiffness: 60 },
          opacity: { duration: 0.2, ease: "easeOut" },
        }}
        viewport={{ once: true }}
        className="text-center mb-12"
        level="title48"
      >
        Explore by <span className="text-Primary">categories</span>
      </MotionTitle>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {exploreCategories.map((item, index) => (
          <Link to={`/catgory-details/${item.name}`} state={{ data: item }} key={index}>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              // viewport={{ once: true, amount: 0.3 }}
              transition={{
                delay: 0.3,
                y: { type: "spring", stiffness: 60 },
                opacity: { duration: 0.3, ease: "easeOut" },
              }}
              viewport={{ once: true }}
              key={index}
              className="relative max-w-[365px] hover:border-Secondary duration-300 border-6 rounded-12"
            >
              <img
                src={item.image}
                alt=""
                className="w-full rounded-t-12 hover:scale-[1.01] cursor-pointer duration-300"
              />
              <div className="absolute left-0 rounded-b-12 bottom-0 w-full h-[76px] bg-custom2">
                <motion.h3
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  // viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    delay: 0.3,
                    y: { type: "tween", stiffness: 60 },
                    opacity: { duration: 0.3, ease: "easeOut" },
                  }}
                  viewport={{ once: true }}
                  className="absolute flex items-center justify-center w-full h-full text-white"
                >
                  {item.name}
                </motion.h3>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ExploreCategories;
