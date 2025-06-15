import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { useHotPickData } from "@/hooks/useHotPickData";
import SkeletonCard from "../contactComponents/SkeletonCard";
const HotPicks = () => {
  const { data: hotPickData, isLoading, isError, error } = useHotPickData();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
      </div>
    );
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  const { sectionTitle, items } = hotPickData || {};

  const MotionTitle = motion(Title);
  return (
    <div className="w-full px-4">
      <MotionTitle
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{
          delay: 0.3,
          y: { type: "tween", stiffness: 60 },
          opacity: { duration: 0.3, ease: "easeOut" },
        }}
        viewport={{ once: true }}
        className="text-center mb-12 max-w-[600px] w-full mx-auto"
        level="title48"
      >
        {sectionTitle}
      </MotionTitle>

      <div className="flex flex-col lg:flex-row w-full items-center gap-6">
        {items?.map((item, index) => {
          const isCenter = index === 1;

          return (
            <motion.div
              key={item._id}
              initial={
                isCenter
                  ? { y: 300, opacity: 0 }
                  : { x: index === 0 ? -100 : 100, opacity: 0 }
              }
              whileInView={{ x: 0, y: 0, opacity: 1 }}
              transition={{
                duration: 1,
                delay: 1,
                x: { type: "spring", stiffness: 60 },
                y: { type: "spring", stiffness: 60 },
                opacity: { duration: 0.2 },
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className={`w-full ${
                isCenter
                  ? "lg:w-[60%] aspect-[16/9]"
                  : "lg:w-[20%] aspect-[4/5]"
              } sm:h-[374px] relative group overflow-hidden`}
            >
              <img
                src={item.imageUrl}
                alt={`Hot Pick ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300 w-full h-[76px] bg-custom2">
                <div className="flex flex-col">
                  <Title
                    className="text-white"
                    level={isCenter ? "title18" : "title12"}
                  >
                    {item.title}
                  </Title>
                  <Title
                    className="text-white"
                    level={isCenter ? "title14" : "title12"}
                  >
                    {item.location}
                  </Title>
                </div>
                <Title
                  className="text-white"
                  level={isCenter ? "title18" : "title12"}
                >
                  ${item.price}
                </Title>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default HotPicks;
