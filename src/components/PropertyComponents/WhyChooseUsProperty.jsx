/* eslint-disable no-unused-vars */
import { slideInBottom, slideInLeft, slideInRight } from "@/animation/animate";
import { motion } from "framer-motion";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Currence, Man, Mort } from "@/lib/CustomIconPackages";
import React from "react";
import { BookmarkPlus } from "lucide-react";
import { usePropertyWhyChooseUs } from "@/hooks/propertyHooks/CMSHooks";

const WhyChooseUsProperty = () => {

  const { data } = usePropertyWhyChooseUs();


  return (
    <div className="section-padding-x lg:px-[200px] section-padding-y flex gap-4 flex-col lg:flex-row justify-between items-center">
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full lg:w-1/2 overflow-hidden relative"
      >
        <img
          className="hover:scale-105 transform transition-all duration-300 ease-in-out"
          src={data?.section?.backgroundContent}
          alt="image"
        />
        <div className="absolute bottom-0 right-0 transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 my-4 bg-white p-4 rounded-lg shadow">
          <div className="bg-[#EB6753] text-white w-12 h-12 flex justify-center items-center rounded-full text-white]">
            <BookmarkPlus />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Top Rent</p>
            <h2 className="text-lg font-bold">{data?.section?.totalRent}</h2>
          </div>
        </div>
      </motion.div>
      <div className="w-full lg:w-1/2">
        <motion.h2
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-lg lg:text-3xl font-bold mb-4"
          dangerouslySetInnerHTML={{ __html: data?.section?.title }}
        >

        </motion.h2>
        <motion.p
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-ful lg:w-[60%] text-[#181A20]"
          dangerouslySetInnerHTML={{ __html: data?.section?.subtitle }}
        >
        </motion.p>
        <div>
          {
            data?.steps?.map((step, index) => (
              <motion.div
                key={index}
                variants={slideInBottom}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col lg:flex-row items-center gap-4 my-4"
              >
                <div className="w-16 h-16 flex justify-center items-center   bg-gray-200 rounded-full">
                  <img src={step?.iconUrl} className="w-8 mx-auto" alt="" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold mb-2"
                    dangerouslySetInnerHTML={{ __html: step?.title }} 
                  >
                  </h2>
                  <p className="text-sm text-gray-500 w-ful lg:w-[70%]"
                  dangerouslySetInnerHTML={{ __html: step?.subtitle }}
                  >
                  </p>
                </div>
              </motion.div>
            ))
          }


        </div>
      </div>
    </div>
  );
};

export default WhyChooseUsProperty;
