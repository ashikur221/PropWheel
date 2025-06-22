import BuyerMessage from "@/components/buyerDashboard/BuyerMessage";
import SellerMessage from "@/components/sellerDashboard/SellerMessage";
import React from "react";

const SellerMessages = () => {
  return (
    <div className="m-3">
      <h3 className="text-[24px] font-medium text-Dark ">Messages</h3>
      <BuyerMessage />
    </div>
  );
};

export default SellerMessages;
