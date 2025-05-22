import SellerDashboardCard from "@/components/sellerDashboard/SellerDashboardCard";
import SellerManageAds from "@/components/sellerDashboard/SellerManageAds";
import React from "react";
import { motion } from "framer-motion";
import { SlideLeft } from "@/animation/animate";
import { ScrollRestoration } from "react-router-dom";

const SellerDashboard = () => {
  return (
    
    <div className="min-w-full p-5">
        <ScrollRestoration/>
      <div className="flex justify-between items-center">
        <div>
          <motion.h3
            variants={SlideLeft(0.2)}
            initial="initial"
            whileInView="animate"
            className="text-[24px] font-medium text-Dark"
          >
            Welcome Back, John Smith
          </motion.h3>
          <p className="my-2 font-light">
            Manage your listings, check messages, and track your ad performance.
          </p>
        </div>
        <button className="px-[16px] py-[10px] rounded-lg bg-Primary text-[#FFF] text-[15px] font-medium button-hover">
          + Post new ads
        </button>
      </div>
      <SellerDashboardCard />
      <SellerManageAds />
    </div>
  );
};

export default SellerDashboard;
