import React from "react";
import Title from "../common/Title";
import car1 from "@/assets/images/car1.png";
import car2 from "@/assets/images/car4.png";
import car3 from "@/assets/images/car3.png";
import car4 from "@/assets/images/car4.png";
import car5 from "@/assets/images/car5.png";
import car6 from "@/assets/images/car6.png";
import car7 from "@/assets/images/car7.png";
import car8 from "@/assets/images/car8.png";
import { motion } from "framer-motion";
const exploreCategories = [
  {
    name: "Cars",
    image: car1,
  },
  {
    name: "Trailers",
    image: car2,
  },
  {
    name: "Buses",
    image: car3,
  },
  {
    name: "Prime Movers",
    image: car4,
  },
  {
    name: "Boats",
    image: car5,
  },
  {
    name: "Bikes",
    image: car6,
  },
  {
    name: "Tippers",
    image: car7,
  },
  {
    name: "Trucks",
    image: car8,
  },
];
const ExploreCategories = () => {
  const MotionTitle = motion(Title);
  return (
    <div className="section-padding-x">
<MotionTitle
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{
    delay: 0.4,
    y: { type: "spring", stiffness: 60 },
    opacity: { duration: 0.2, ease: "easeOut" }
  }}
  viewport={{ once: true }}
  className="text-center mb-12"
  level="title48"
>
  Explore by <span className="text-Primary">categories</span>
</MotionTitle>


<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {exploreCategories.map((item, index) => (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      // viewport={{ once: true, amount: 0.3 }}
      transition={{
        delay: 0.3,
        y: { type: "spring", stiffness: 60 },
        opacity: { duration: 0.3, ease: "easeOut" }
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
            opacity: { duration: 0.3, ease: "easeOut" }
          }}
          viewport={{ once: true }}
          className="absolute flex items-center justify-center w-full h-full text-white"
        >
          {item.name}
        </motion.h3>
      </div>
    </motion.div>
  ))}
</div>



    </div>
  );
};

export default ExploreCategories;
