import React from "react";
import image from "../../assets/images/sellerimage.png";
import { ScrollRestoration } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import usePriceData from "@/hooks/usePriceData";

const Price = () => {
  const { data: priceData, isLoading, isError, error } = usePriceData();

  if (isLoading) {
    return <div>Loading data...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { title, subTitle, backgroundContent, logoWhiteUrl } = priceData;
  return (
    <div
      className="min-h-screen flex justify-center items-center px-4 py-8"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${backgroundContent})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ScrollRestoration />
      <Helmet>
        <title> Price</title>
      </Helmet>

      <div className="text-center text-[#FFF]">
        <motion.h2
          variants={SlideLeft(0.2)}
          initial="initial"
          animate="animate"
          className="text-[32px] lg:text-[48px] mb-7 font-semibold"
        >
          {logoWhiteUrl ? logoWhiteUrl : "Logo Here"}
        </motion.h2>
        <motion.p
          variants={SlideRight(0.2)}
          initial="initial"
          animate="animate"
          className="font-bold text-[20px] md:text-[32px] mb-6 w-full md:w-[70%] mx-auto"
        >
          {title}
        </motion.p>
        <p className="w-full md:w-[60%] mx-auto text-[18px] font-extralight my-4">
          {subTitle}
        </p>
        <CommonPageWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-6">
            <div className="w-full max-w-md mx-auto bg-[#E6F2EA] rounded-2xl shadow-xl p-8 flex flex-col justify-between h-[545px] hover:scale-95 transform transition-all duration-300 ease-in-out">
              {/* Plan Button */}
              <button className="self-start bg-[#FFF] text-gray-800  font-semibold px-4 py-2 rounded-lg">
                Free Plan
              </button>

              {/* Price */}
              <p className="text-3xl md:text-5xl text-left font-bold text-Primary">
                $200{" "}
                <span className="text-base font-medium text-gray-600">
                  / Month
                </span>
              </p>
              <hr className="text-[#09BD3F]" />
              {/* Features */}
              <div className="text-left">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Why should you take this
                </h2>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                </ul>
              </div>

              {/* Purchase Button */}
              <button className="my-2 bg-Primary text-white font-medium py-3 rounded-lg hover:bg-opacity-90 transition">
                Purchase Now
              </button>
            </div>
            <div className="w-full max-w-md mx-auto bg-Primary text-[#FFF] rounded-2xl shadow-xl p-8 flex flex-col justify-between h-[545px] hover:scale-95 transform transition-all duration-300 ease-in-out">
              {/* Plan Button */}
              <button className="self-start bg-[#FFFFFF3D] text-[#FFF] font-semibold px-4 py-2 rounded-lg">
                Basic Plan
              </button>

              {/* Price */}
              <p className="text-3xl md:text-5xl text-left font-bold">
                $800{" "}
                <span className="text-base font-medium text-[#B3D8BE]">
                  / Month
                </span>
              </p>
              <hr className="text-[#FFF]" />
              {/* Features */}
              <div className="text-left">
                <h2 className="text-xl font-semibold mb-2">
                  Why should you take this
                </h2>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                </ul>
              </div>

              {/* Purchase Button */}
              <button className="my-2 bg-[#FFF] text-Primary font-medium py-3 rounded-lg hover:bg-opacity-90 transition">
                Purchase Now
              </button>
            </div>
            <div className="w-full max-w-md mx-auto bg-[#E6F2EA] rounded-2xl shadow-xl p-8 flex flex-col justify-between h-[545px] hover:scale-95 transform transition-all duration-300 ease-in-out">
              {/* Plan Button */}
              <button className="self-start bg-[#FFF] text-gray-800  font-semibold px-4 py-2 rounded-lg">
                Professional Plan
              </button>

              {/* Price */}
              <p className="text-3xl md:text-5xl text-left font-bold text-Primary">
                $1000{" "}
                <span className="text-base font-medium text-gray-600">
                  / Month
                </span>
              </p>
              <hr className="text-[#09BD3F]" />
              {/* Features */}
              <div className="text-left">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Why should you take this
                </h2>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Lorem ipsum dolor sit amet</li>
                </ul>
              </div>

              {/* Purchase Button */}
              <button className="my-2 bg-Primary text-white font-medium py-3 rounded-lg hover:bg-opacity-90 transition">
                Purchase Now
              </button>
            </div>
          </div>
        </CommonPageWrapper>
      </div>
    </div>
  );
};

export default Price;
