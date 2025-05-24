import React from "react";
import Title from "../common/Title";
import hot1 from "../../assets/images/hot1.png";
import hot2 from "../../assets/images/hot2.png";
import hot3 from "../../assets/images/hot3.png";
import { motion } from "framer-motion";
const HotPicks = () => {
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
        Snappy's <span className="text-Primary">Hot Picks</span> Bite-sized
        deals. Big-time value.
      </MotionTitle>

      <div className="flex flex-col lg:flex-row w-full items-center gap-6">
        {/* Left Small Card */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
            x: { type: "spring", stiffness: 60 },
            opacity: { duration: 0.2 },
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="w-full lg:w-[20%] aspect-[4/5] sm:h-[374px] relative group overflow-hidden"
        >
          <img
            src={hot1}
            alt="Hot Pick 1"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300 w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className="text-white" level="title12">
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className="text-white" level="title12">
                24983 Lou Field, Austria
              </Title>
            </div>
            <Title className="text-white" level="title12">
              $99,000*
            </Title>
          </div>
        </motion.div>

        {/* Center Large Card */}
        <motion.div
          initial={{ y: 300, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
            y: { type: "spring", stiffness: 60 },
            opacity: { duration: 0.2 },
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="w-full lg:w-[60%] aspect-[16/9] sm:h-[374px] relative group overflow-hidden"
        >
          <img
            src={hot2}
            alt="Hot Pick 2"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300 w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className="text-white" level="title18">
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className="text-white" level="title14">
                24983 Lou Field, Austria
              </Title>
            </div>
            <Title className="text-white" level="title18">
              $99,000*
            </Title>
          </div>
        </motion.div>

        {/* Right Small Card */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
            x: { type: "spring", stiffness: 60 },
            opacity: { duration: 0.2 },
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="w-full lg:w-[20%] aspect-[4/5] sm:h-[374px] relative group overflow-hidden"
        >
          <img
            src={hot3}
            alt="Hot Pick 3"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300 w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className="text-white" level="title12">
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className="text-white" level="title12">
                24983 Lou Field, Austria
              </Title>
            </div>
            <Title className="text-white" level="title12">
              $99,000*
            </Title>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HotPicks;
