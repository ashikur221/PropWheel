import { useSellerCount } from "@/hooks/useSellerHooks";
import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";



const SellerDashboardCard = ({data}) => {

  

  const cardData = [
    {
      img: imageProvider.total,
      bg: "#F0F0FF",
      value: data?.totalAds,
      label: "Total Ads",
    },
    {
      img: imageProvider.bookmark,
      bg: "#F3FFDC",
      value: data?.activeAds,
      label: "Active Ads",
    },
    {
      img: imageProvider.pending,
      bg: "#FFF4E2",
      value: data?.pendingAds,
      label: "Pending Ads",
    },
    {
      img: imageProvider.mail,
      bg: "#FFEAE8",
      value: data?.unreadMessages,
      label: "Unread Message",
    },
    {
      img: imageProvider.view,
      bg: "#E2F4FF",
      value: data?.totalView,
      label: "Total Ads View",
    },
  ];

  // console.log('Seller count', data);

  return (
    <div className="my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
      {cardData.map((card, index) => (
        <div
          key={index}
          className="w-full min-h-[173px] bg-[#FFF] rounded-lg p-4 button-hover"
        >
          <img
            className="p-3 rounded-lg m-2"
            style={{ backgroundColor: card.bg }}
            src={card.img}
            alt="icon"
          />
          <p className="ml-2 text-[#5A5C5F] mt-8">
            <span className="text-[32px] font-semibold text-Dark">
              {card.value}{" "}
            </span>
            {card.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SellerDashboardCard;
