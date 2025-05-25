import SellerDashboardCard from "@/components/sellerDashboard/SellerDashboardCard";
import SellerManageAds from "@/components/sellerDashboard/SellerManageAds";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const SellerDashboard = () => {
  return (
    <div className="w-full p-2 lg:p-5">
      <ScrollRestoration />
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
        <div>
          <h3 className="text-[24px] font-medium text-Dark">
            Welcome Back, John Smith
          </h3>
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
