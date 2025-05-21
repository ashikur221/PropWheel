import BuyBanner from "@/components/buyComponents/BuyBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const BuyPage = () => {
  return (
    <>
    <ScrollRestoration />
      <BuyBanner />
    </>
  );
};

export default BuyPage;
