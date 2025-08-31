import SellerAddCards from "@/components/sellerDashboard/SellerAddCards";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useSellerVehicles } from "@/hooks/useSellerHooks";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { Link, ScrollRestoration } from "react-router-dom";

const SellerMyAds = () => {
  const [adds, setAdds] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const axiosSecure = useAxiosSecure();
  // const { data: allAds } = useSellerVehicles();
  const { data: allAds, refetch: refetchAllVehicles } = useQuery({
    queryKey: ["allAds", currentPage],
    queryFn: async () => {
      const params = {
        page: currentPage,
        limit: 6,
      };
      const res = await axiosSecure.get('/seller/ad-list', { params });
      return res?.data?.data;

    }
  })
  // console.log("all ads from Seller my Ads", allAds);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <div>
      <ScrollRestoration />

      <div className="w-full ">
        {allAds?.vehicles?.length > 0 ? (
          <SellerAddCards data={allAds} onPageChange={handlePageChange} refetchAllVehicles={refetchAllVehicles} />
        ) : (
          <div className="h-[80vh] flex flex-col justify-center items-center text-center">
            <h2 className="text-[24px] font-medium mb-4">
              You haven’t created any ads yet!
            </h2>

            <Link to={'/seller-dashboard/create-ads'}>
              <button

                className="bg-Primary text-[#FFF] px-[16px] py-[10px] rounded-lg button-hover"
              >
                Create New ads
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerMyAds;
