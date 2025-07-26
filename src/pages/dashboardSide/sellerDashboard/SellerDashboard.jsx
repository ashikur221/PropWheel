import SellerDashboardCard from "@/components/sellerDashboard/SellerDashboardCard";
import SellerManageAds from "@/components/sellerDashboard/SellerManageAds";
import SellerManagePropertyAds from "@/components/sellerDashboard/SellerManagePropertyAds";
import { useSellerCount, useSellerVehicles } from "@/hooks/useSellerHooks";
import React from "react";
import { Link, ScrollRestoration } from "react-router-dom";

const SellerDashboard = () => {
  const { data: sellerCount } = useSellerCount();
  const { data: sellerVehicles } = useSellerVehicles();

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
        <Link to={"create-ads"}>
          <button className="px-[16px] py-[10px] rounded-lg bg-Primary text-[#FFF] text-[15px] font-medium button-hover">
            + Post new ads
          </button>
        </Link>
      </div>
      <SellerDashboardCard data={sellerCount} />
      <SellerManageAds data={sellerVehicles} />
      <SellerManagePropertyAds />
    </div>
  );
};

export default SellerDashboard;
