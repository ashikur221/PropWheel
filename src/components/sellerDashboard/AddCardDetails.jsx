import DetailsImageBanner from "@/components/buyerDashboard/DetailsImageBanner";
import PropertyDetails from "@/components/buyerDashboard/PropertyDetails";
import Title from "@/components/common/Title";
import React from "react";
import { Helmet } from "react-helmet-async";
import { ScrollRestoration } from "react-router-dom";

const AddCardDetails = () => {
  return (
    <div>
      <ScrollRestoration />
      <Helmet>
        <title>FusionTech | Ads Card Details</title>
      </Helmet>
      <h2 className="text-[24px] font-medium text-Dark my-2">
        John's Trailer Deals
      </h2>

      <div className="bg-white rounded-lg p-6">
        <Title level="title48">2025 VIKING Drop Deck Widener</Title>
        <p className="text-Grey my-5">Drop Deck-New</p>

        <div className="">
          <div className=" gap-6 lg:gap-8">
            {/* image gallery section  */}
            <div className="">
              <DetailsImageBanner />
            </div>

            {/* key points  */}
            <PropertyDetails />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCardDetails;
