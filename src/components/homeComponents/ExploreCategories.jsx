import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useCategorydata from "@/hooks/useCategorydata";
import SkeletonCard from "../contactComponents/SkeletonCard";
import { imageProvider } from "@/imageProvider/ImageProvider";

const ExploreCategories = () => {
  const { data: categoryData, isLoading, isError, error } = useCategorydata();
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
      </div>
    );
  }



  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        Error: {error.message}
      </div>
    );
  }


  const { title, categories } = categoryData || {};

  const words = title?.split(" ");
  const lastWord = words?.pop();
  const rest = words?.join(" ");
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
        {rest} <span className="text-Primary">{lastWord}</span>
      </MotionTitle>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[
          ...(categories || []),
          {
            _id: "default-property-card",
            name: "Property",
            image: imageProvider?.property,
          },
        ]?.map((item, index) => (
          <Link
            to={
              item._id === "default-property-card"
                ? "/property-layout"
                : `/catgory-details/${item._id}`
            }
            state={item._id === "default-property-card" ? null : { data: item }}
            key={index}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.3,
                y: { type: "spring", stiffness: 60 },
                opacity: { duration: 0.3, ease: "easeOut" },
              }}
              viewport={{ once: true }}
              className="relative max-w-[365px] hover:border-Secondary duration-300 border-6 rounded-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[250px] overflow-hidden hover:scale-[1.01] cursor-pointer duration-300 rounded-lg"
              />
              <div className="absolute left-0 rounded-b-12 bottom-0 w-full h-[76px] bg-custom2">
                <motion.h3
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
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
