import BuyBanner from "@/components/buyComponents/BuyBanner";
import BuyCards from "@/components/buyComponents/BuyCards";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const BuyPage = () => {
  return (
    <>
      <ScrollRestoration />
      <BuyBanner />
      <CommonPageWrapper>
        <BuyCards />
      </CommonPageWrapper>
    </>
  );
};

export default BuyPage;
