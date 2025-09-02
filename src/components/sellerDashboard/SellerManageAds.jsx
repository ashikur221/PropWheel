import { AuthContext } from "@/context";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Edit, Eye, Mail } from "lucide-react";
import React, { useContext } from "react";
import { Link } from "react-router-dom";
const messages = [
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "03 Min Ago",
    image: imageProvider.man,
  },
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "10 Min Ago",
    image: imageProvider.man,
  },
  {
    name: "Jhon",
    message:
      "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.",
    time: "15 Min Ago",
    image: imageProvider.man,
  },
];

const SellerManageAds = ({ data }) => {
  const { reusableCards } = useContext(AuthContext);

  console.log(reusableCards);
  // console.log('seller ads', data);
  return (
    <div className="flex flex-col xl:flex-row gap-5">
      <div className="w-full  bg-[#FFFFFF] p-5 rounded-lg">
        <div className="flex justify-between">
          <h2 className="text-[20px] font-medium text-Dark my-2">
            Manage Vehicle Ads
          </h2>
          <Link to={"/seller-dashboard/my-ads/my-vehicle"}>
            <button className="bg-[#015289] w-fit text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
              View all Ads
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          {data?.vehicles?.slice(0, 4)?.map((item, index) => (
            <div
              key={index}
              className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden relative"
            >
              <img
                className="w-full hover:scale-105 h-[300px] object-cover transform transition-all duration-300 ease-in-out "
                src={item?.imageUrls[0]}
                alt="image"
              />
              {item?.isActive ? (
                <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-Secondary py-2 px-4 ">
                  Active ad
                </p>
              ) : (
                <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-red-500 py-2 px-4 ">
                  Inactive ad
                </p>
              )}

              <Link to={`/seller-dashboard/edit-card-details/${item?._id}`}>
                <p className="bg-white absolute top-2 right-2 rounded-xl p-2">
                  <Edit />
                </p>
              </Link>
              <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                  <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                    {item?.title}
                  </h2>
                  <div className="flex items-center gap-4 font-light">
                    <div className="flex items-center gap-0.5">
                      <Eye size={20} />
                      <p>{item?.view}</p>
                    </div>
                    {/* <div className="flex items-center gap-1.5">
                      <Mail size={20} />
                      <p>{reusableCards?.mail}</p>
                    </div> */}
                  </div>
                </div>
                <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                  {item?.bodyType}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                  <Link to={`/ads-view-details/${item?._id}`}>
                    <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="w-full flex-1 min-h-[578px]  bg-[#FFFFFF] p-8 rounded-lg">
        <h3 className="text-[20px] font-medium text-Dark">
          Recent Buyer Messages
        </h3>

        {messages.map((msg, index) => (
          <div
            key={index}
            className="flex  gap-3 mt-4 mb-2 border border-[#F0F0F0] p-5 rounded-lg"
          >
            <img className="w-[54px] h-[54px]" src={msg.image} alt={msg.name} />
            <div>
              <h4 className="text-[16px] font-medium text-Dark mb-2">
                {msg.name}
              </h4>
              <p className="my-2 text-[#5A5C5F] text-[15px] font-light">
                {msg.message}
              </p>
              <p className="text-sm font-extralight text-[#5A5C5F]">
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default SellerManageAds;
