import { useBuyerCount } from "@/hooks/useBuyerHooks";
import { imageProvider } from "@/imageProvider/ImageProvider";
import React from "react";



const BuyerDashboardCard = () => {
  const { data: countData } = useBuyerCount();

  const cardData = [
    {
      img: imageProvider.bookmark,
      bg: "#F3FFDC",
      value: countData?.savedAds,
      label: "Saved Ads",
    },
    {
      img: imageProvider.mail,
      bg: "#FFEAE8",
      value: countData?.unreadMessages,
      label: "Unread Messages",
    },
    // {
    //   img: imageProvider.view,
    //   bg: "#E2F4FF",
    //   value: 5,
    //   label: "Ads Viewed This Week",
    // },
  ];

  return (
    <div className="my-8 grid grid-cols-1 sm:grid-cols-2 xlg:grid-cols-5 gap-4 md:gap-5 justify-center">
      {cardData.map((card, index) => (
        <div
          key={index}
          className="w-full md:max-w-[273px] mx-auto  bg-[#FFF] rounded-lg p-4  shadow-sm hover:shadow-md"
        >
          <div className="flex items-start">
            <img
              className={`p-3 rounded-lg`}
              style={{ backgroundColor: card.bg }}
              src={card.img}
              alt="icon"
              width={48}
              height={48}
            />
          </div>
          <div className="mt-6 ml-2">
            <p className="text-[32px] font-semibold text-Dark">{card.value}</p>
            <p className="text-[#5A5C5F] text-sm md:text-base">{card.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BuyerDashboardCard;
