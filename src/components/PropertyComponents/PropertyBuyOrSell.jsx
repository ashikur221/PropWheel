/* eslint-disable no-unused-vars */
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import buy from "../../assets/images/buy.png";
import { Zooming } from "@/animation/animate";
import { useBuySellSection } from "@/hooks/propertyHooks/CMSHooks";

const PropertyBuyOrSell = () => {

  const { data } = useBuySellSection();



  return (
    <motion.div
      variants={Zooming(0.4)}
      initial="initial"
      whileInView={"animate"}
      viewport={{ once: true }}
      className="section-padding-x py-8 lg:py-16"
    >
      <div className="relative w-full h-[400px] lg:h-[600px] ">
        <img
          src={data?.backgroundContent}
          alt="Truck Banner"
          className="w-full h-full object-cover rounded-12"
        />

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 rounded-12" />

        {/* Centered Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-white text-xl">{data?.remark}</p>
          <h1 className="text-white lg:text-4xl font-semibold w-full lg:w-[60%] mx-auto my-4 leading-normal"
            dangerouslySetInnerHTML={{ __html: data?.title }}>
          </h1>
          <div className="flex gap-4">
            <Link to={"/seller-dashboard/property/create-ads"}>
              <button className="mt-6 px-6 text-[15px] py-3 bg-Primary text-white hover:bg-white hover:text-black rounded-lg cursor-pointer">
                {data?.submitButtonText}
              </button>
            </Link>
            <Link to={"/property-layout/buy-property/explore-by-category"}>
              <button className="mt-6 px-6 text-[15px] py-3 bg-white text-black hover:bg-Primary hover:text-white rounded-lg cursor-pointer">
                {data?.browseButtonText}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyBuyOrSell;
