import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";

const cardData = [
  {
    img: imageProvider.total,
    bg: "#F0F0FF",
    value: 25,
    label: "Total Ads",
  },
  {
    img: imageProvider.bookmark,
    bg: "#F3FFDC",
    value: 15,
    label: "Active Ads",
  },
  {
    img: imageProvider.pending,
    bg: "#FFF4E2",
    value: 10,
    label: "Pending Ads",
  },
  {
    img: imageProvider.mail,
    bg: "#FFEAE8",
    value: 5,
    label: "Unread Message",
  },
  {
    img: imageProvider.view,
    bg: "#E2F4FF",
    value: 120,
    label: "Total Ads View",
  },
];

const SellerDashboardCard = () => {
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
