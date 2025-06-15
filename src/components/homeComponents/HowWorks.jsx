import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import useHowToWorkData from "@/hooks/useHowToWorkData";

const HowWorks = () => {
  const {
    data: howitWorksData,
    isLoading,
    isError,
    error,
  } = useHowToWorkData();

  if (isLoading) {
    return <div>Loading data...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { sectionTitle, sectionSubTitle, steps } = howitWorksData || {};

  const MotionTitle = motion(Title);
  return (
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 w-full px-4 md:px-0">
      {/* Left Column */}
      <div className="w-full lg:w-[40%]">
        <MotionTitle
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
          className=""
          level="title48"
        >
          {sectionTitle}
        </MotionTitle>
        <MotionTitle
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 3,
            delay: 1,
            y: { type: "spring", stiffness: 60 },
            opacity: { duration: 0.2 },
            ease: "easeOut",
          }}
          className="text-Grey mt-6"
          level="title16"
        >
          {sectionSubTitle}
        </MotionTitle>
      </div>

      {/* Right Grid Section */}
      <div className="w-full lg:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-6 ">
        {steps.map((item, index) => (
          <div key={index} className="flex flex-col lg:flex-row gap-4">
            <motion.p
              className="block"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{
                duration: 1,
                delay: 1,
                x: { type: "spring", stiffness: 60 },
                opacity: { duration: 0.2 },
                ease: "easeOut",
              }}
            >
              <img className="w-16 h-16" src={item.icon} alt="icon" />
            </motion.p>
            <div className="border-l pl-3 flex flex-col gap-6 border-Grey">
              <MotionTitle
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 2,
                  x: { type: "spring", stiffness: 60 },
                  opacity: { duration: 0.2 },
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                level={"title24"}
              >
                <span>{index + 1}. </span>
                {item.title}
              </MotionTitle>
              <MotionTitle
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 3,
                  delay: 1,
                  y: { type: "spring", stiffness: 60 },
                  opacity: { duration: 0.2 },
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="text-Grey"
                level={"title16"}
              >
                {item.description}
              </MotionTitle>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowWorks;
