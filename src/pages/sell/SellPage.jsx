/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "@/animation/animate";
import { Link, ScrollRestoration, useNavigate } from "react-router-dom";
import useSellData from "@/hooks/useSellData";
import SkeletonCard from "@/components/contactComponents/SkeletonCard";
import { getItem } from "@/lib/LocalStorage";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const SellPage = () => {
  const { data: sellData, isLoading, isError, error } = useSellData();
  const userRole = getItem("userRole");
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 section-padding-x  section-padding-y">
        <SkeletonCard /> <SkeletonCard />
      </div>
    );
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  const { backgroundContent, content } = sellData || {};

  const handleRoutes = (path) => {
    console.log(path);
    if (userRole !== "seller") {
      toast.error("You are not a seller");
      return;
    } else {
      navigate(path);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center px-4 py-8 mb-8"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${backgroundContent})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ScrollRestoration />
      <div className="flex flex-col md:flex-row items-center gap-6">
        {content?.map(({ title, des, buttonText, _id }, index) => (
          <motion.div
            key={_id}
            variants={index === 0 ? SlideRight(0.2) : SlideLeft(0.2)}
            initial="initial"
            animate="animate"
            className="w-full max-w-[395px] h-auto md:h-[298px] bg-white p-4 flex justify-center items-center rounded-lg"
          >
            <div className="text-center">
              <h2 className="text-[#191919] text-[24px] font-medium mb-4">
                {title}
              </h2>
              <p className="text-[#5A5C5F] text-[16px] mb-2">{des}</p>
              {/* <Link
                to={buttonText === "Create Ad" ? "/seller-dashboard/create-ads" : "/seller-dashboard/my-ads"}
              > */}
              <button
                onClick={() =>
                  handleRoutes(
                    buttonText === "Create Ad"
                      ? "/seller-dashboard/create-ads"
                      : "/seller-dashboard/my-ads"
                  )
                }
                className="px-4 py-2 bg-Primary rounded-lg text-white mt-6 cursor-pointer hover:scale-95 transform transition-all duration-300 ease-in-out"
              >
                {buttonText}
              </button>
              {/* </Link> */}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SellPage;
