import React, { useContext } from "react";
import { Link, ScrollRestoration } from "react-router-dom";
import { Eye, Mail, Edit } from "lucide-react";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { AuthContext } from "@/context";

const SellerManagePropertyAds = ({ data }) => {
  const { reusableCards } = useContext(AuthContext);
  const propertyData = {
    properties: [
      {
        _id: "1",
        title: "Luxury Beachfront Villa",
        imageUrls: imageProvider.property6,
        isActive: true,
        view: 245,
        bodyType: "4 Beds | 3 Baths | 3,200 sqft",
        price: "$1,250,000",
        inquiries: 12,
      },
      {
        _id: "2",
        title: "Downtown Modern Apartment",
        imageUrls: imageProvider.property7,
        isActive: true,
        view: 189,
        bodyType: "2 Beds | 2 Baths | 1,200 sqft",
        price: "$750,000",
        inquiries: 8,
      },
      {
        _id: "3",
        title: "Mountain View Cabin",
        imageUrls: imageProvider.property7,
        isActive: false,
        view: 76,
        bodyType: "3 Beds | 2 Baths | 1,800 sqft",
        price: "$450,000",
        inquiries: 5,
      },
      {
        _id: "4",
        title: "Suburban Family Home",
        imageUrls: imageProvider.property6,
        isActive: true,
        view: 312,
        bodyType: "5 Beds | 3 Baths | 3,500 sqft",
        price: "$950,000",
        inquiries: 18,
      },
    ],
  };

  return (
    <div className="flex flex-col xl:flex-row gap-5 py-6">
      <ScrollRestoration />
      <div className="w-full bg-[#FFFFFF] p-5 rounded-lg">
        <div className="flex justify-between">
          <h2 className="text-[20px] font-medium text-Dark my-2">
            Manage Property Ads
          </h2>
          <Link to={"/seller-dashboard/my-ads/my-property"}>
            <button className="bg-[#015289] w-fit text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
              View all Properties
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          {data?.properties?.slice(0, 4)?.map((item, index) => (
            <div
              key={index}
              className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden relative"
            >
              <img
                className="w-full h-[300px] object-cover hover:scale-105 transform transition-all duration-300 ease-in-out"
                src={item?.image_urls[0]}
                alt="property"
              />
              {item?.isActive ? (
                <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-Secondary py-2 px-4">
                  Active ad
                </p>
              ) : (
                <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-red-500 py-2 px-4">
                  Inactive ad
                </p>
              )}

              <Link to={`/seller-dashboard/property/edit-ads/${item?._id}`}>
                <p className="bg-white absolute top-2 right-2 rounded-xl p-2">
                  <Edit />
                </p>
              </Link>
              <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                  <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                    {item?.headline}
                  </h2>
                  <div className="flex items-center gap-4 font-light">
                    <div className="flex items-center gap-0.5">
                      <Eye size={20} />
                      <p>{item?.view}</p>
                    </div>
                    {/* <div className="flex items-center gap-1.5">
                      <Mail size={20} />
                      <p>{item?.inquiries || reusableCards?.mail}</p>
                    </div> */}
                  </div>
                </div>
                <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                  {item?.bedrooms} beds | {item?.bathrooms} baths | {item?.land_area} {item?.land_unit}
                </p>
                <p className="text-Primary font-medium text-lg text-center sm:text-left">
                  {item?.price}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                  <Link to={`/ads-property-details/${item?._id}`}>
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
    </div>
  );
};

export default SellerManagePropertyAds;
