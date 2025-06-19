import React from "react";
import Title from "../common/Title";
import CreateAcc from "../common/Icons/CreateAcc";
import Message from "../common/Icons/Message";
import Verify from "../common/Icons/Verify";
import { motion } from "framer-motion";

const data = [
  {
    icons: <CreateAcc />,
    title: "Verified Listings Only",
    description:
      "Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.",
  },
  {
    icons: <Message />,
    title: "Direct Contact",
    description:
      "Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.",
  },
  {
    icons: <Verify />,
    title: "Nationwide Reach",
    description:
      "Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.",
  },
  {
    icons: <CreateAcc />,
    title: "Secure Payments",
    description:
      "Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.",
  },
];

const WhyChooseUs = () => {
  const MotionTitle = motion(Title);
  return (
    <div className=" flex flex-col xmd:flex-row gap-20 w-full">
      <div className="xmd:w-[40%]">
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
          Why Choose Us?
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
          Buying or selling a trailer has never been easier. Our platform is
          built to make the process simple, fast, and hassle-free. Just follow a
          few easy steps to get started and you're on your way.
        </MotionTitle>
      </div>
      <div className="xmd:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-10">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col xmd:flex-row gap-5">
            <motion.p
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
              {item.icons}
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

export default WhyChooseUs;
