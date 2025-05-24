import SellerAddCards from "@/components/sellerDashboard/SellerAddCards";
import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";

const SellerMyAds = () => {
  const [adds, setAdds] = useState(false);

  return (
    <div>
      <ScrollRestoration />

      <div className="w-full ">
        {adds === true ? (
          <SellerAddCards />
        ) : (
          <div className="h-[80vh] flex flex-col justify-center items-center text-center">
            <h2 className="text-[24px] font-medium mb-4">
              You haven’t saved any ads yet!
            </h2>
            <p className="text-[16px] my-4 font-medium">
              🛻 Start browsing to find your next ride. When you see something
              you like, just tap 'Save Ad'!
            </p>
            <button
              onClick={() => setAdds(true)}
              className="bg-Primary text-[#FFF] px-[16px] py-[10px] rounded-lg button-hover"
            >
              Create New ads
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerMyAds;
